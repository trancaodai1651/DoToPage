import { useEffect, useRef, useState } from 'react';
import { Copy, ExternalLink, Mail, MessageCircle, MessagesSquare, Send, X } from 'lucide-react';
import type { Language, StudioTemplate } from '../types';
import { localize } from '../data/localized';
import { CONTACT, getContactLinks, getOrderMessage } from '../data/contact';

export const ORDER_TEXT = {
  contact: localize('Liên hệ', 'Contact', 'お問い合わせ', '문의'),
  order: localize('Đặt mẫu', 'Order template', 'このテンプレートを相談', '템플릿 주문'),
  title: localize('Liên hệ đặt landing page', 'Order a landing page', 'ランディングページ制作のご相談', '랜딩 페이지 제작 문의'),
  copy: localize('Sao chép lời nhắn', 'Copy message', 'メッセージをコピー', '메시지 복사'),
  copied: localize('Đã sao chép lời nhắn.', 'Message copied.', 'メッセージをコピーしました。', '메시지를 복사했습니다.'),
  selected: localize('Đã chọn lời nhắn để bạn sao chép.', 'The message is selected for manual copying.', '選択したメッセージをコピーしてください。', '선택한 메시지를 복사하세요.'),
  close: localize('Đóng', 'Close', '閉じる', '닫기'),
  message: localize('Lời nhắn đặt hàng', 'Order message', '依頼メッセージ', '주문 메시지'),
  paste: localize('Với Messenger và Zalo, dán lời nhắn vào ô chat. Telegram và email mở sẵn bản nháp.', 'Paste the message in Messenger or Zalo. Telegram and email open a draft.', 'MessengerとZaloではメッセージを貼り付けてください。Telegramとメールでは下書きが開きます。', 'Messenger와 Zalo에서는 메시지를 붙여넣으세요. Telegram과 이메일은 초안을 엽니다.'),
};

export function OrderDialog({ lang, template, onClose }: {
  lang: Language;
  template?: StudioTemplate;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const [feedback, setFeedback] = useState('');
  const message = getOrderMessage(template);
  const links = getContactLinks(message);
  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback(ORDER_TEXT.copied[lang]);
    } catch {
      messageField.current?.focus();
      messageField.current?.select();
      setFeedback(ORDER_TEXT.selected[lang]);
    }
  };

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  const items = [
    { label: 'Facebook Messenger', url: links.messenger, icon: MessagesSquare, copy: true },
    { label: 'Zalo', url: links.zalo, icon: MessageCircle, copy: true },
    { label: 'Telegram', url: links.telegram, icon: Send, copy: false },
    { label: 'Email', url: links.email, icon: Mail, copy: false },
  ];

  return (
    <dialog
      ref={dialog}
      aria-labelledby="order-title"
      onClose={onClose}
      className="order-dialog m-auto w-[min(100%-2rem,34rem)] max-h-[90dvh] overflow-auto rounded-3xl border border-slate-200 bg-white p-5 text-slate-950 shadow-2xl sm:p-7"
    >
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 id="order-title" className="text-xl font-extrabold sm:text-2xl">{ORDER_TEXT.title[lang]}</h2>
          {template && <p className="mt-1 text-sm font-semibold text-teal-800">{template.title[lang]}</p>}
        </div>
        <button type="button" onClick={() => dialog.current?.close()} aria-label={ORDER_TEXT.close[lang]} className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-slate-100 hover:bg-slate-200">
          <X className="size-5" />
        </button>
      </header>

      <label className="mt-5 block text-sm font-bold" htmlFor="order-message">{ORDER_TEXT.message[lang]}</label>
      <textarea id="order-message" ref={messageField} value={message} readOnly rows={template ? 4 : 2} className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700" />
      <button type="button" onClick={() => void copyMessage()} className="mt-1 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-1 text-sm font-bold text-teal-800 hover:underline">
        <Copy className="size-4" /> {ORDER_TEXT.copy[lang]}
      </button>
      <p className="min-h-5 text-xs text-teal-800" aria-live="polite">{feedback}</p>

      <div className="mt-2 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
        {items.map(({ label, url, icon: Icon, copy }) => (
          <a
            key={label}
            href={url}
            target={label === 'Email' ? undefined : '_blank'}
            rel={label === 'Email' ? undefined : 'noopener noreferrer'}
            onClick={copy ? () => { void copyMessage(); } : undefined}
            className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-bold hover:border-teal-700 hover:bg-teal-50"
          >
            <Icon className="size-4 shrink-0 text-teal-800" /> {label}
            <ExternalLink className="ml-auto size-3.5 text-slate-500" aria-hidden="true" />
          </a>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-600">{ORDER_TEXT.paste[lang]}</p>
      <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-teal-800 underline underline-offset-2">
        Facebook · TrCaoDai
      </a>
    </dialog>
  );
}
