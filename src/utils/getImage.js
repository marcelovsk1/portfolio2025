import swiftImage from "../Assets/Skills/swift.png";
import JSImage from "../Assets/Skills/js.png";
import reactImage from "../Assets/Skills/react.png";
import pythonImage from "../Assets/Skills/python_2.png";
import CImage from "../Assets/Skills/csharp.png";
import railsImage from "../Assets/Skills/rails.svg";
import ruby from "../Assets/Skills/ruby.png";
import gitImage from "../Assets/Skills/git_icon.png";
import unityImage from "../Assets/Skills/unity_logo.png";
import trenditImage from "../Assets/Skills/trendit_img.png";
import typescript from "../Assets/Skills/typescript_logo.svg.png";
import openai from "../Assets/Skills/openai.png";
import evryImage from "../Assets/Skills/evryj.png";
import liquid from "../Assets/Skills/liquid.png";
import pucpr from "../Assets/Skills/Brasão_PUCPR.png";
import pucrs from "../Assets/Skills/pucrs.png";
import lewagon from "../Assets/Skills/le_wagon.png";
import revelo from "../Assets/Skills/revelo1.jpg";
import revelo2 from "../Assets/Skills/revelo.png";
import abra from "../Assets/Skills/abra.png";
import usp from "../Assets/Skills/usp-logo-png.png";
import usp2 from "../Assets/Skills/usp-logo-0.png";
import revelo2026 from "../Assets/Skills/revelo-2026.png";
import evryJewels from "../Assets/Skills/evryjewels.jpeg";

// Mapeia o caminho salvo nos JSONs (src/Data) para a imagem importada.
// Ao adicionar uma imagem nova, importe-a acima e adicione a entrada aqui.
const images = {
  "Skills/swift.png": swiftImage,
  "Skills/js.png": JSImage,
  "Skills/react.png": reactImage,
  "Skills/python.png": pythonImage,
  "Skills/csharp.png": CImage,
  "Skills/typescript_logo.svg.png": typescript,
  "Skills/rails.svg": railsImage,
  "Skills/ruby.png": ruby,
  "Skills/git_icon.png": gitImage,
  "Skills/unity.svg": unityImage,
  "Skills/trendit_img.png": trenditImage,
  "Skills/openai.png": openai,
  "Skills/evryj.png": evryImage,
  "Skills/liquid.png": liquid,
  "Skills/Brasão_PUCPR.png": pucpr,
  "Skills/pucrs.png": pucrs,
  "Skills/le_wagon.png": lewagon,
  "Skills/revelo1.jpg": revelo,
  "Skills/revelo.png": revelo2,
  "Skills/abra.png": abra,
  "Skills/usp-logo-png.png": usp,
  "Skills/usp-logo-0.png": usp2,
  "Skills/revelo-2026.png": revelo2026,
  "Skills/evryjewels.jpeg": evryJewels,
};

const getImage = (imageSrc) => images[imageSrc] ?? null;

export default getImage;
