use serde::Serialize;
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RuntimeInfo {
    pub is_tauri: bool,
    pub os: String,
    pub arch: String,
    pub app_version: String,
    pub exports_dir: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ExportResult {
    pub saved_path: String,
    pub bytes_written: usize,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ExportedFile {
    pub name: String,
    pub path: String,
    pub size_bytes: u64,
}

fn resolve_exports_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let base = app
        .path()
        .document_dir()
        .or_else(|_| app.path().app_data_dir())
        .map_err(|e| format!("Failed to resolve exports base directory: {e}"))?;
    let dir = base.join("DoToPageExports");
    fs::create_dir_all(&dir).map_err(|e| format!("Failed to create exports directory: {e}"))?;
    Ok(dir)
}

fn sanitize_filename(raw: &str) -> String {
    let clean: String = raw
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.' {
                c
            } else {
                '-'
            }
        })
        .collect();
    let trimmed = clean.trim_matches(|c| c == '.' || c == '-');
    let base = if trimmed.is_empty() {
        "landing-page"
    } else {
        trimmed
    };
    if base.ends_with(".html") {
        base.to_string()
    } else {
        format!("{base}.html")
    }
}

#[tauri::command]
fn get_runtime_info(app: AppHandle) -> Result<RuntimeInfo, String> {
    let exports_dir = resolve_exports_dir(&app)?;
    Ok(RuntimeInfo {
        is_tauri: true,
        os: std::env::consts::OS.to_string(),
        arch: std::env::consts::ARCH.to_string(),
        app_version: app.package_info().version.to_string(),
        exports_dir: exports_dir.to_string_lossy().to_string(),
    })
}

#[tauri::command]
fn export_landing_html(app: AppHandle, filename: String, html: String) -> Result<ExportResult, String> {
    let exports_dir = resolve_exports_dir(&app)?;
    let safe_name = sanitize_filename(&filename);
    let target = exports_dir.join(safe_name);
    let bytes_written = html.len();
    fs::write(&target, html).map_err(|e| format!("Failed to write HTML file: {e}"))?;
    Ok(ExportResult {
        saved_path: target.to_string_lossy().to_string(),
        bytes_written,
    })
}

#[tauri::command]
fn list_exported_files(app: AppHandle) -> Result<Vec<ExportedFile>, String> {
    let exports_dir = resolve_exports_dir(&app)?;
    let mut files = Vec::new();
    let entries = fs::read_dir(&exports_dir)
        .map_err(|e| format!("Failed to read exports directory: {e}"))?;
    for entry in entries.flatten() {
        let path = entry.path();
        if path.is_file() {
            if let Ok(meta) = entry.metadata() {
                files.push(ExportedFile {
                    name: entry.file_name().to_string_lossy().to_string(),
                    path: path.to_string_lossy().to_string(),
                    size_bytes: meta.len(),
                });
            }
        }
    }
    files.sort_by(|a, b| a.name.cmp(&b.name));
    Ok(files)
}

#[tauri::command]
fn save_custom_collection(app: AppHandle, json_data: String) -> Result<String, String> {
    let data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to resolve app data dir: {e}"))?;
    fs::create_dir_all(&data_dir).map_err(|e| format!("Failed to create app data dir: {e}"))?;
    let target = data_dir.join("custom-collection.json");
    fs::write(&target, json_data).map_err(|e| format!("Failed to save collection: {e}"))?;
    Ok(target.to_string_lossy().to_string())
}

#[tauri::command]
fn load_custom_collection(app: AppHandle) -> Result<Option<String>, String> {
    let data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to resolve app data dir: {e}"))?;
    let target = data_dir.join("custom-collection.json");
    if !target.exists() {
        return Ok(None);
    }
    let content = fs::read_to_string(&target)
        .map_err(|e| format!("Failed to read collection: {e}"))?;
    Ok(Some(content))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            get_runtime_info,
            export_landing_html,
            list_exported_files,
            save_custom_collection,
            load_custom_collection
        ])
        .run(tauri::generate_context!())
        .expect("error while running DoToPage Tauri v2 application");
}
