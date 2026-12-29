import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiSwift,
  SiRuby,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiGreensock,
  SiShopify,
  SiFlask,
  SiFirebase,
  SiSqlite,
  SiRubyonrails,
  SiUnity,
  SiGit,
  SiGithub,
  SiVercel,
  SiClaude,
  SiAnthropic,
  SiGooglegemini,
  SiTailwindcss,
  SiDocker,
  SiPostgresql,
  SiWordpress,
  SiNodedotjs,
  SiNeo4J,
  SiGooglecloud,
  SiGraphql,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { DiApple } from "react-icons/di";
import { BsOpenai } from "react-icons/bs";
import skillGroups from "../Data/Skill.json";

// Marcas que não existem no react-icons: SVGs desenhados a partir dos logos oficiais.
const TapcartIcon = ({ color = "#3F1EFB", ...props }) => (
  <svg viewBox="0 0 32 32" fill={color} xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M30.4455 11.9845L21.6046 3.31328C21.1105 2.82648 20.5233 2.44019 19.8766 2.17661C19.2299 1.91303 18.5364 1.77734 17.8361 1.77734C17.1358 1.77734 16.4424 1.91303 15.7956 2.17661C15.1489 2.44019 14.5617 2.82648 14.0676 3.31328L10.1333 7.19056C12.1901 7.51233 14.0625 8.54279 15.4142 10.0969C16.766 11.6509 17.5086 13.6268 17.5086 15.6696C17.5086 17.7123 16.766 19.6882 15.4142 21.2422C14.0625 22.7963 12.1901 23.8268 10.1333 24.1485L14.0865 28.0295C14.5805 28.5163 15.1678 28.9026 15.8145 29.1662C16.4612 29.4298 17.1546 29.5655 17.855 29.5655C18.5553 29.5655 19.2487 29.4298 19.8954 29.1662C20.5421 28.9026 21.1294 28.5163 21.6235 28.0295L30.4455 19.3546C31.441 18.3768 32.0002 17.0514 32.0002 15.6696C32.0002 14.2877 31.441 12.9623 30.4455 11.9845Z" />
    <path d="M10.0126 7.30847L10.1332 7.1902C8.88273 6.99457 7.6039 7.06733 6.38491 7.40346C5.16591 7.73959 4.03578 8.33109 3.07246 9.13715C2.10915 9.94321 1.33558 10.9446 0.80514 12.0724C0.274697 13.2001 0 14.4272 0 15.6692C0 16.9111 0.274697 18.1383 0.80514 19.266C1.33558 20.3937 2.10915 21.3952 3.07246 22.2012C4.03578 23.0073 5.16591 23.5988 6.38491 23.9349C7.6039 24.2711 8.88273 24.3438 10.1332 24.1482L10.0126 24.0299C7.75275 21.812 6.48331 18.8048 6.48331 15.6692C6.48331 12.5336 7.75275 9.52638 10.0126 7.30847Z" />
  </svg>
);

const KlaviyoIcon = ({ color = "#232426", ...props }) => (
  <svg viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M2 5h20l-6 7 6 7H2z" />
  </svg>
);

// Ícones usados em src/Data/Skill.json (campo "icon").
// Para adicionar um novo: procure o nome em https://react-icons.github.io/react-icons
// (de preferência no pacote "si" / Simple Icons), importe acima e registre aqui com a cor da marca.
const skillIcons = {
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  javascript: { Icon: SiJavascript, color: "#F0DB4F" },
  python: { Icon: SiPython, color: "#3776AB" },
  swift: { Icon: SiSwift, color: "#F05138" },
  ruby: { Icon: SiRuby, color: "#CC342D" },
  csharp: { Icon: TbBrandCSharp, color: "#512BD4" },
  objectivec: { Icon: DiApple, color: "#000000" },
  html: { Icon: SiHtml5, color: "#E34F26" },
  css: { Icon: SiCss, color: "#1572B6" },
  react: { Icon: SiReact, color: "#61DAFB" },
  nextjs: { Icon: SiNextdotjs, color: "#000000" },
  tailwind: { Icon: SiTailwindcss, color: "#06B6D4" },
  gsap: { Icon: SiGreensock, color: "#88CE02" },
  shopify: { Icon: SiShopify, color: "#7AB55C" },
  tapcart: { Icon: TapcartIcon, color: "#3F1EFB" },
  klaviyo: { Icon: KlaviyoIcon, color: "#232426" },
  flask: { Icon: SiFlask, color: "#000000" },
  firebase: { Icon: SiFirebase, color: "#FFA000" },
  sqlite: { Icon: SiSqlite, color: "#003B57" },
  postgres: { Icon: SiPostgresql, color: "#4169E1" },
  nodejs: { Icon: SiNodedotjs, color: "#5FA04E" },
  neo4j: { Icon: SiNeo4J, color: "#4581C3" },
  gcp: { Icon: SiGooglecloud, color: "#4285F4" },
  graphql: { Icon: SiGraphql, color: "#E10098" },
  rails: { Icon: SiRubyonrails, color: "#D30001" },
  claude: { Icon: SiClaude, color: "#D97757" },
  chatgpt: { Icon: BsOpenai, color: "#10A37F" },
  gemini: { Icon: SiGooglegemini, color: "#8E75B2" },
  anthropic: { Icon: SiAnthropic, color: "#000000" },
  openai: { Icon: BsOpenai, color: "#000000" },
  unity: { Icon: SiUnity, color: "#000000" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "#181717" },
  docker: { Icon: SiDocker, color: "#2496ED" },
  vercel: { Icon: SiVercel, color: "#000000" },
  wordpress: { Icon: SiWordpress, color: "#21759B" },
};

// Nome da skill (como em Skill.json) -> chave do ícone.
// Nomes usados fora do Skill.json (ex.: nos projetos) entram em EXTRA_NAMES.
const EXTRA_NAMES = { WordPress: "wordpress" };

const iconKeyByName = {
  ...EXTRA_NAMES,
  ...Object.fromEntries(
    skillGroups.flatMap((group) => group.items.map((item) => [item.name, item.icon]))
  ),
};

// Retorna { Icon, color } para um nome de skill, ou undefined se não houver ícone.
export const getSkillIcon = (name) => skillIcons[iconKeyByName[name]];

export default skillIcons;
