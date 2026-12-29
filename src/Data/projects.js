import shoesApp from "../img/shoesapp.png";
import netflixApp from "../img/netflixapp.png";
import weatherApp from "../img/weatherapp.png";
import newsApp from "../img/newsapp.png";
import guessGame from "../img/guessgame.png";
import messengerApp from "../img/mensagerapp.png";
import socialMedia from "../img/socialmedia.png";
import ios3d from "../img/ios3d.png";
import gameOfCodes from "../img/game_of_codes.png";
import adidas from "../img/adidas.png";
import scraper from "../img/scraper.png";
import firstPortfolio from "../img/myportfolio.png";
import cubeRumble from "../img/box.png";
import openWorld from "../img/BEAUTIFUL_3D_WORLD1.png";
import zipFetch from "../img/poc.png";
import aiChatbot from "../img/artf.png";
import slider from "../img/slider.png";
import productCard from "../img/product.png";
import discountBar from "../img/discount.png";
import menu from "../img/menu.png";
import filterBubbles from "../img/bubble.png";
import pace from "../img/pace.png";
import shopifyTheme from "../img/theme2.jpg";
import bundle from "../img/bundle.jpg";
import thisPortfolio from "../img/portfolio-v2.png";
import wordpress from "../img/wordpress.png";

/*
 * Projetos do Playground.
 * - stack: nomes iguais aos de src/Data/Skill.json para o ícone aparecer automaticamente
 * - github / demo: deixe null quando não existir
 * - featured: true para aparecer nos cards grandes do topo
 */
const projects = [
  {
    title: "My Shopify Theme",
    description: "A custom Shopify theme, built from scratch with Liquid.",
    image: shopifyTheme,
    year: 2025,
    stack: ["Shopify Liquid", "Theme Development"],
    github: null,
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7316179512864481280/",
    featured: true,
  },
  {
    title: "Shoes App",
    description: "3D CGI applied to a SwiftUI iOS app.",
    image: shoesApp,
    year: 2024,
    stack: ["SwiftUI"],
    github: "https://github.com/marcelovsk1/Shoes-App",
    demo: "https://www.linkedin.com/posts/marceloamaralalves_iosdevelopment-swiftui-ios-activity-7191889677941948416-Qlsg/",
    featured: true,
  },
  {
    title: "Game of Codes",
    description: "A PvP game in Rails + JS that introduces coding to beginners.",
    image: gameOfCodes,
    year: 2023,
    stack: ["Ruby on Rails", "Ruby", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/KittySou/game-of-codes",
    demo: "https://www.game-of-codes.pro/",
    featured: true,
  },
  {
    title: "This Portfolio",
    description: "My new portfolio, built with React.",
    image: thisPortfolio,
    year: 2027,
    stack: ["React", "GSAP"],
    github: "https://github.com/marcelovsk1/portfolio2025",
    demo: "https://www.linkedin.com/posts/marceloamaralalves_softwaredeveloper-developer-frontenddeveloper-activity-7297659005278035968-MD8r",
    featured: true,
  },
  {
    title: "Product Bundle",
    description: "A product bundle builder for an e-commerce store.",
    image: bundle,
    year: 2025,
    stack: ["Shopify Liquid", "Theme Development"],
    github: null,
    demo: "https://evryjewels.ca/pages/phone-case-builder",
  },
  {
    title: "ZipFetch",
    description: "A Flask + SQLite CRUD that fetches address details via the Mail API.",
    image: zipFetch,
    year: 2025,
    stack: ["Python", "Flask", "SQLite"],
    github: "https://github.com/marcelovsk1/poc",
    demo: null,
  },
  {
    title: "WordPress Website",
    description: "An agency website built with WordPress.",
    image: wordpress,
    year: 2024,
    stack: ["WordPress"],
    github: null,
    demo: "https://gameofcodes.fun/",
  },
  {
    title: "Pace – Running App",
    description: "My own running app, built with Swift. Coming soon!",
    image: pace,
    year: 2024,
    stack: ["SwiftUI"],
    github: null,
    demo: "https://www.linkedin.com/posts/marceloamaralalves_ios-iosdevelopment-developer-activity-7213925743867662337-QBwl",
  },
  {
    title: "AI Chatbot",
    description: "A chatbot that uses AI to answer questions and provide information.",
    image: aiChatbot,
    year: 2024,
    stack: ["SwiftUI", "OpenAI API"],
    github: "https://github.com/marcelovsk1/AI_ImageGenerator",
    demo: "https://www.linkedin.com/posts/marceloamaralalves_swiftui-gptprompt-artificialintelligence-activity-7206720699531423744-9-Ui",
  },
  {
    title: "3D Content in iOS",
    description: "Stunning 3D content integrated into iOS with Spline.",
    image: ios3d,
    year: 2024,
    stack: ["SwiftUI"],
    github: "https://github.com/marcelovsk1/3d_graphics/blob/master/3d_content/ContentView.swift",
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7188979149032570880/",
  },
  {
    title: "Cube Rumble",
    description: "My first game project in Unity, just for fun.",
    image: cubeRumble,
    year: 2024,
    stack: ["Unity", "C#"],
    github: "https://github.com/marcelovsk1/BoxRumble",
    demo: null,
  },
  {
    title: "3D Open World",
    description: "A 3D open world made with the Unity engine.",
    image: openWorld,
    year: 2024,
    stack: ["Unity", "C#"],
    github: "https://github.com/marcelovsk1/BoxRumble",
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7183925251368468481/",
  },
  {
    title: "Netflix Clone",
    description: "A Netflix clone in Objective-C with movies and TV shows.",
    image: netflixApp,
    year: 2024,
    stack: ["Objective-C"],
    github: "https://github.com/marcelovsk1/netflix-app-clone",
    demo: null,
  },
  {
    title: "Scraper Bot",
    description: "Automates web data collection through scraping techniques.",
    image: scraper,
    year: 2024,
    stack: ["Python", "Firebase"],
    github: "https://github.com/marcelovsk1/scraper-demo",
    demo: null,
  },
  {
    title: "Filter Collection",
    description: "Filter bubbles for store collections, built with Liquid.",
    image: filterBubbles,
    year: 2024,
    stack: ["Shopify Liquid", "Theme Development"],
    github: null,
    demo: "https://evryjewels.ca/",
  },
  {
    title: "Discount Bar",
    description: "A bar that hands the customer a discount code, built with Liquid.",
    image: discountBar,
    year: 2024,
    stack: ["Shopify Liquid", "Theme Development"],
    github: null,
    demo: "https://evryjewels.ca/",
  },
  {
    title: "Slider Section Collection",
    description: "A set of fully customized slider sections, built with Liquid.",
    image: slider,
    year: 2024,
    stack: ["Shopify Liquid", "Theme Development"],
    github: null,
    demo: "https://evryjewels.ca/",
  },
  {
    title: "Adidas Landing Page",
    description: "A concept landing page for Adidas Originals.",
    image: adidas,
    year: 2024,
    stack: ["React"],
    github: "https://github.com/marcelovsk1/rct-4",
    demo: null,
  },
  {
    title: "My First Portfolio",
    description: "My first personal portfolio, built with React.",
    image: firstPortfolio,
    year: 2023,
    stack: ["React"],
    github: "https://github.com/marcelovsk1/my-new-portfolio",
    demo: null,
  },
  {
    title: "News App",
    description: "A Swift news app powered by Firebase and a news API.",
    image: newsApp,
    year: 2023,
    stack: ["SwiftUI", "Firebase"],
    github: "https://github.com/marcelovsk1/NewsApp",
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7188638289367621632/",
  },
  {
    title: "E-commerce Menu",
    description: "A navigation menu for an e-commerce store, built with Liquid.",
    image: menu,
    year: 2023,
    stack: ["Shopify Liquid", "Theme Development"],
    github: null,
    demo: "https://evryjewels.ca/",
  },
  {
    title: "Product Card",
    description: "A product card built with Liquid.",
    image: productCard,
    year: 2023,
    stack: ["Shopify Liquid", "Theme Development"],
    github: null,
    demo: "https://evryjewels.ca/",
  },
  {
    title: "Messenger App",
    description: "A messaging platform in Swift to send and receive messages instantly.",
    image: messengerApp,
    year: 2023,
    stack: ["SwiftUI"],
    github: "https://github.com/marcelovsk1/message-app1/tree/master",
    demo: null,
  },
  {
    title: "Guess PvP Game",
    description: "A multiplayer guessing game where you identify doodles.",
    image: guessGame,
    year: 2023,
    stack: ["SwiftUI"],
    github: "https://github.com/marcelovsk1/guess-multiplayer-game",
    demo: null,
  },
  {
    title: "Social Media App",
    description: "A Swift app replicating the core features of a photo-sharing platform.",
    image: socialMedia,
    year: 2023,
    stack: ["SwiftUI"],
    github: "https://github.com/marcelovsk1/SocialMediaClone",
    demo: null,
  },
  {
    title: "Weather App",
    description: "Displays weather data from an API in a simple Swift app.",
    image: weatherApp,
    year: 2023,
    stack: ["SwiftUI"],
    github: "https://github.com/marcelovsk1/SwiftWeatherApp",
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7120763456319799296/",
  },
];

export default projects;
