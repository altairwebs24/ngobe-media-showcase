const projectUrl = import.meta.env["VITE_SUPABASE_URL"];
const bucketUrl = projectUrl
  ? `${projectUrl.replace(/\/+$/, "")}/storage/v1/object/public/ngobe-media`
  : "";

const publicFile = (name: string) => (bucketUrl ? `${bucketUrl}/${name}` : "");

export const ngobeMedia = {
  logo: publicFile("logo.png"),
  heroVideo: publicFile("home-hero.mp4"),
  heroPoster: publicFile("home-hero-poster.jpg"),
  eventScreen: publicFile("coronation-screen.jpg"),
  productionTeam: publicFile("production-team.jpg"),
  stageOverview: publicFile("stage-overview.jpg"),
  ledSetup: publicFile("led-test-pattern.jpg"),
  stageWide: publicFile("event-stage.jpg"),
  auditorium: publicFile("auditorium.jpg"),
  gospelStage: publicFile("gospel-stage.jpg"),
  eventBillboard: publicFile("event-billboard.jpg"),
  summerblazeStage: publicFile("summerblaze-stage.jpg"),
  ownerPortrait: publicFile("owner-portrait.png"),
  awardsStageVideo: publicFile("awards-stage.mp4"),
  awardsStagePoster: publicFile("awards-stage-poster.jpg"),
};