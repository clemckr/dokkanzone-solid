import { CardCollection } from "@/types/entitities/enums/CardCollection";

export function getCardCollectionLabel(collection: CardCollection): string {
  switch (collection) {
    case "DFE":
      return "Dokkan Fest Exclusive";
    case "CAR":
      return "Carnival";
    case "LEG":
      return "Légendaire";
    case "WT":
      return "Tenkaichi Budokai";
    case "F2P":
      return "Free to Play";
    default:
      return "Hors détecteur";
  }
}
