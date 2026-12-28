import megaHeaderAsset from "@/assets/mega-virada-faixa.png.asset.json";
import lotofacilHeaderAsset from "@/assets/faixa-lotofacil.png.asset.json";
import quinaHeaderAsset from "@/assets/faixa-quina.png.asset.json";
import milionariaHeaderAsset from "@/assets/faixa-milionaria.png.asset.json";
import lotomaniaHeaderAsset from "@/assets/faixa-lotomania.png.asset.json";
import timemaniaHeaderAsset from "@/assets/faixa-timemania.png.asset.json";
import duplaSenaHeaderAsset from "@/assets/faixa-dupla-sena.png.asset.json";
import lotecaHeaderAsset from "@/assets/faixa-loteca.png.asset.json";
import diaDeSorteHeaderAsset from "@/assets/faixa-dia-de-sorte.png.asset.json";
import superSeteHeaderAsset from "@/assets/faixa-super-sete.png.asset.json";

export interface ReferenceProduct {
  id: string;
  name: string;
  header: string;
  prize: string;
  shortPrize: string;
  concurso: string;
  drawLabel: "Sorteio" | "Apuração";
  weekday: string;
  dateTime: string;
  closing: string;
  closingOnNewLine?: boolean;
  price: string;
  hasBolao: boolean;
}

export const REFERENCE_PRODUCTS: ReferenceProduct[] = [
  {
    id: "mega",
    name: "mega da virada",
    header: megaHeaderAsset.url,
    prize: "R$ 1.000.000.000,00",
    shortPrize: "(R$1 Bilhão)",
    concurso: "3100",
    drawLabel: "Sorteio",
    weekday: "Sexta-Feira",
    dateTime: "01/01/2027 às 11h00",
    closing: "9 dias",
    price: "R$ 6,00",
    hasBolao: true,
  },
  {
    id: "facil",
    name: "lotofácil",
    header: lotofacilHeaderAsset.url,
    prize: "R$ 2.000.000,00",
    shortPrize: "(R$2 Milhões)",
    concurso: "3861",
    drawLabel: "Sorteio",
    weekday: "Terça-Feira",
    dateTime: "22/12/2026 às 21h00",
    closing: "52 minutos",
    closingOnNewLine: true,
    price: "R$ 3,50",
    hasBolao: true,
  },
  {
    id: "quina",
    name: "quina",
    header: quinaHeaderAsset.url,
    prize: "R$ 3.000.000,00",
    shortPrize: "(R$3 Milhões)",
    concurso: "7193",
    drawLabel: "Sorteio",
    weekday: "Terça-Feira",
    dateTime: "22/12/2026 às 21h00",
    closing: "52 minutos",
    closingOnNewLine: true,
    price: "R$ 3,00",
    hasBolao: true,
  },
  {
    id: "milionaria",
    name: "+milionária",
    header: milionariaHeaderAsset.url,
    prize: "R$ 129.000.000,00",
    shortPrize: "(R$129 Milhões)",
    concurso: "418",
    drawLabel: "Sorteio",
    weekday: "Quarta-Feira",
    dateTime: "23/12/2026 às 21h00",
    closing: "1 dia",
    price: "R$ 6,00",
    hasBolao: true,
  },
  {
    id: "mania",
    name: "lotomania",
    header: lotomaniaHeaderAsset.url,
    prize: "R$ 7.000.000,00",
    shortPrize: "(R$7 Milhões)",
    concurso: "3015",
    drawLabel: "Sorteio",
    weekday: "Quarta-Feira",
    dateTime: "23/12/2026 às 21h00",
    closing: "1 dia",
    price: "R$ 3,00",
    hasBolao: false,
  },
  {
    id: "timemania",
    name: "timemania",
    header: timemaniaHeaderAsset.url,
    prize: "R$ 600.000,00",
    shortPrize: "(R$600 Mil)",
    concurso: "2484",
    drawLabel: "Sorteio",
    weekday: "Terça-Feira",
    dateTime: "22/12/2026 às 21h00",
    closing: "52 minutos",
    closingOnNewLine: true,
    price: "R$ 3,50",
    hasBolao: true,
  },
  {
    id: "dupla",
    name: "dupla sena",
    header: duplaSenaHeaderAsset.url,
    prize: "R$ 850.000,00",
    shortPrize: "(R$850 Mil)",
    concurso: "3048",
    drawLabel: "Sorteio",
    weekday: "Quarta-Feira",
    dateTime: "23/12/2026 às 21h00",
    closing: "1 dia",
    price: "R$ 3,00",
    hasBolao: true,
  },
  {
    id: "loteca",
    name: "loteca",
    header: lotecaHeaderAsset.url,
    prize: "R$ 600.000,00",
    shortPrize: "(R$600 Mil)",
    concurso: "1291",
    drawLabel: "Apuração",
    weekday: "Sábado",
    dateTime: "26/12/2026 às 11h00",
    closing: "3 dias",
    price: "R$ 4,00",
    hasBolao: true,
  },
  {
    id: "sorte",
    name: "dia de sorte",
    header: diaDeSorteHeaderAsset.url,
    prize: "R$ 1.200.000,00",
    shortPrize: "(R$1,2 Milhão)",
    concurso: "1379",
    drawLabel: "Sorteio",
    weekday: "Terça-Feira",
    dateTime: "22/12/2026 às 21h00",
    closing: "52 minutos",
    closingOnNewLine: true,
    price: "R$ 2,50",
    hasBolao: true,
  },
  {
    id: "sete",
    name: "super sete",
    header: superSeteHeaderAsset.url,
    prize: "R$ 1.850.000,00",
    shortPrize: "(R$1,8 Milhão)",
    concurso: "938",
    drawLabel: "Sorteio",
    weekday: "Quarta-Feira",
    dateTime: "23/12/2026 às 21h00",
    closing: "1 dia",
    price: "R$ 3,00",
    hasBolao: true,
  },
];
