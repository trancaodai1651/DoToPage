import type { LandingTemplateModule } from './shared/types';
import dotoBioLinks from './doto-bio-links';
import dotoCreatorMedia from './doto-creator-media';
import dotoTiktokPicks from './doto-tiktok-picks';
import dotoShopeeHome from './doto-shopee-home';
import dotoAffReview from './doto-aff-review';
import dotoAffCompare from './doto-aff-compare';
import dotoLensPortfolio from './doto-lens-portfolio';
import dotoDevCases from './doto-dev-cases';
import dotoBrandDesign from './doto-brand-design';
import dotoArchWork from './doto-arch-work';
import dotoVideoReel from './doto-video-reel';
import dotoLedNetwork from './doto-led-network';
import dotoFanNight from './doto-fan-night';
import dotoDoohStories from './doto-dooh-stories';
import dotoFanPlanner from './doto-fan-planner';
import * as dotoCircleLed from './doto-circle-led';
import dotoStarFandom from './doto-star-fandom';
import dotoRoadshowPro from './doto-roadshow-pro';
import dotoOohAgency from './doto-ooh-agency';
import dotoMallLcd from './doto-mall-lcd';
import dotoOverseasDooh from './doto-overseas-dooh';
import dotoDoohPremiere from './doto-dooh-premiere';
import dotoMediaProof from './doto-media-proof';
import dotoCityLedNetwork from './doto-city-led-network';
import dotoFanCheckin from './doto-fan-checkin';
import dotoFanBirthdayHub from './doto-fan-birthday-hub';
import dotoFanComeback from './doto-fan-comeback';
import dotoBusRoadshow from './doto-bus-roadshow';
import dotoConvertibleShowcase from './doto-convertible-showcase';
import dotoLiveShop from './doto-live-shop';
import dotoShopeeBundles from './doto-shopee-bundles';
import dotoAffDesk from './doto-aff-desk';
import dotoAffEditor from './doto-aff-editor';
import dotoMakerShop from './doto-maker-shop';
import dotoAgentPortfolio from './doto-agent-portfolio';
import dotoMakeupPortfolio from './doto-makeup-portfolio';
import dotoWoodworkPortfolio from './doto-woodwork-portfolio';
import dotoTeacherPortfolio from './doto-teacher-portfolio';
import dotoBakerPortfolio from './doto-baker-portfolio';
import * as formaCreativeAgency from './forma-creative-agency';
import * as medipulseHealthcare from './medipulse-healthcare';
import * as nexusflowSaasAi from './nexusflow-saas-ai';
import * as volturaEvMotors from './voltura-ev-motors';
import * as heliogridSolar from './heliogrid-solar';
import * as monocraftPortfolio from './monocraft-portfolio';
import * as kodoEdtechAcademy from './kodo-edtech-academy';
import * as synthconfEvents from './synthconf-events';
import * as atelierNoirEcommerce from './atelier-noir-ecommerce';
import * as auraglassSpatialAi from './auraglass-spatial-ai';
import * as velvetBotanicaSpa from './velvet-botanica-spa';
import * as cargopulseLogistics from './cargopulse-logistics';
import * as aureliaRealEstate from './aurelia-real-estate';
import * as prismglassWealth from './prismglass-wealth';
import * as popdropStreetwear from './popdrop-streetwear';
import * as soraArtisanRestaurant from './sora-artisan-restaurant';
import * as valkyrieGamingEsports from './valkyrie-gaming-esports';
import * as pawcloudPetcare from './pawcloud-petcare';
import * as sentinelzeroCyber from './sentinelzero-cyber';
import * as horizonTravelExpeditions from './horizon-travel-expeditions';
import * as soundwaveMediaCreator from './soundwave-media-creator';
import * as kinetixFitnessWellness from './kinetix-fitness-wellness';
import * as vaultbridgeFintech from './vaultbridge-fintech';
import * as lexguardLegalCorporate from './lexguard-legal-corporate';

import * as dotoCoastResort from './doto-coast-resort';
import * as dotoSpaceInteriors from './doto-space-interiors';
import * as dotoVowWeddings from './doto-vow-weddings';
import * as dotoSmileDental from './doto-smile-dental';
import * as dotoGarageService from './doto-garage-service';
import * as dotoPrecisionManufacturing from './doto-precision-manufacturing';
import * as dotoCommunityBooks from './doto-community-books';
import * as dotoPhinCafe from './doto-phin-cafe';

export const CIRCLE_MEDIA_TEMPLATE = dotoCircleLed.template;

const modules: LandingTemplateModule[] = [
  dotoCircleLed,
  dotoFanBirthdayHub,
  dotoBusRoadshow,
  dotoFanComeback,
  dotoConvertibleShowcase,
  dotoMallLcd,
  dotoOverseasDooh,
  dotoDoohPremiere,
  dotoMediaProof,
  dotoCityLedNetwork,
  dotoFanCheckin,
  dotoLiveShop,
  dotoShopeeBundles,
  dotoAffDesk,
  dotoAffEditor,
  dotoMakerShop,
  dotoAgentPortfolio,
  dotoMakeupPortfolio,
  dotoWoodworkPortfolio,
  dotoTeacherPortfolio,
  dotoBakerPortfolio,
  dotoBioLinks,
  dotoTiktokPicks,
  dotoLensPortfolio,
  dotoLedNetwork,
  dotoCreatorMedia,
  dotoShopeeHome,
  dotoAffReview,
  dotoDevCases,
  dotoFanNight,
  dotoBrandDesign,
  dotoAffCompare,
  dotoArchWork,
  dotoDoohStories,
  dotoVideoReel,
  dotoFanPlanner,
  dotoCoastResort,
  dotoSpaceInteriors,
  dotoVowWeddings,
  dotoSmileDental,
  dotoGarageService,
  dotoPrecisionManufacturing,
  dotoCommunityBooks,
  dotoPhinCafe,
  dotoStarFandom,
  dotoRoadshowPro,
  dotoOohAgency,
  formaCreativeAgency,
  medipulseHealthcare,
  nexusflowSaasAi,
  volturaEvMotors,
  heliogridSolar,
  monocraftPortfolio,
  kodoEdtechAcademy,
  synthconfEvents,
  atelierNoirEcommerce,
  auraglassSpatialAi,
  velvetBotanicaSpa,
  cargopulseLogistics,
  aureliaRealEstate,
  prismglassWealth,
  popdropStreetwear,
  soraArtisanRestaurant,
  valkyrieGamingEsports,
  pawcloudPetcare,
  sentinelzeroCyber,
  horizonTravelExpeditions,
  soundwaveMediaCreator,
  kinetixFitnessWellness,
  vaultbridgeFintech,
  lexguardLegalCorporate,
];

const modulesById = new Map(modules.map((entry) => [entry.template.id, entry]));

export const STUDIO_TEMPLATES = modules.map(({ template }) => template);

export const FEATURED_TEMPLATES = [
  dotoCircleLed.template, dotoFanBirthdayHub.template, dotoAgentPortfolio.template,
  dotoBusRoadshow.template, dotoShopeeBundles.template, dotoMakeupPortfolio.template,
  dotoFanComeback.template, dotoAffDesk.template, dotoConvertibleShowcase.template,
];

export function getTemplateModule(id: string): LandingTemplateModule | undefined {
  return modulesById.get(id);
}
