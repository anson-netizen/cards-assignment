import { insertBadge } from "./badge";
import "./style.css";

insertBadge();

// Your script here

// Card interface
interface CollectorCard {
  cardId: string;
  cardName: string;
  cardCollectorNumber: number;
  cardSet: string;
  cardLink: string;
  cardDesc: string;
}

const cards: CollectorCard[] = [
  {
    cardId: "1778cf9a-2703-41e9-86d7-ec21af8cf61d",
    cardName: "Ainok Bond-Kin",
    cardCollectorNumber: 5,
    cardSet: "2x2",
    cardLink:
      "https://data.cardsandhobbies.com/images/1778cf9a-2703-41e9-86d7-ec21af8cf61d/card.jpg",
    cardDesc:
      "Outlast [1][W] ([1][W], [Tap]: Put a +1/+1 counter on this creature. Outlast only as a sorcery.) Each creature you control with a +1/+1 counter on it has first strike.",
  },
  {
    cardId: "d4282ddd-3e5b-4d4c-b1b7-a48401a3521f",
    cardName: "Wrenn and Six",
    cardCollectorNumber: 553,
    cardSet: "2x2",
    cardLink:
      "https://data.cardsandhobbies.com/images/d4282ddd-3e5b-4d4c-b1b7-a48401a3521f/card.jpg",
    cardDesc:
      '+1: Return up to one target land card from your graveyard to your hand. −1: Wrenn and Six deals 1 damage to any target. −7: You get an emblem with ""Instant and sorcery cards in your graveyard have retrace."" (You may cast instant and sorcery cards from your graveyard by discarding a land card in addition to paying their other costs.)',
  },
  {
    cardId: "1825a719-1b2a-4af9-9cd2-7cb497cd0317",
    cardName: "Force of Negation",
    cardCollectorNumber: 50,
    cardSet: "2x2",
    cardLink:
      "https://data.cardsandhobbies.com/images/1825a719-1b2a-4af9-9cd2-7cb497cd0317/card.jpg",
    cardDesc:
      "If it's not your turn, you may exile a blue card from your hand rather than pay this spell's mana cost. Counter target noncreature spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.",
  },
  {
    cardId: "3c429c40-2389-41e5-8681-4bb274e25eba",
    cardName: "Mana Drain",
    cardCollectorNumber: 57,
    cardSet: "2x2",
    cardLink:
      "https://data.cardsandhobbies.com/images/3c429c40-2389-41e5-8681-4bb274e25eba/card.jpg",
    cardDesc:
      " Counter target spell. At the beginning of your next main phase, add an amount of [C] equal to that spell's mana value.",
  },
  {
    cardId: "9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b",
    cardName: "Dockside Extortionist",
    cardCollectorNumber: 107,
    cardSet: "2x2",
    cardLink:
      "https://data.cardsandhobbies.com/images/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b/card.jpg",
    cardDesc:
      'When Dockside Extortionist enters the battlefield, create X Treasure tokens, where X is the number of artifacts and enchantments your opponents control. (Treasure tokens are artifacts with "[Tap], Sacrifice this artifact: Add one mana of any color.)',
  },
  {
    cardId: "c1a31d52-a407-4ded-bfca-cc812f11afa0",
    cardName: "Mana Vault",
    cardCollectorNumber: 308,
    cardSet: "2x2",
    cardLink:
      "https://data.cardsandhobbies.com/images/c1a31d52-a407-4ded-bfca-cc812f11afa0/card.jpg",
    cardDesc:
      "Mana Vault doesn't untap during your untap step. At the beginning of your upkeep, you may pay [4]. If you do, untap Mana Vault. At the beginning of your draw step, if Mana Vault is tapped, it deals 1 damage to you.[Tap]: Add [C][C][C].",
  },
];

function displayCardContent() {
  const cardsDisplayContent = document.getElementById(
    "cards-display-content-container"
  );
  if (!cardsDisplayContent) {
    return;
  }
  cardsDisplayContent.innerHTML = "";
  cards.forEach((cardContent) => {
    // Padded card collector number with '0' if initially less than 3 digits
    const paddedCollectorNumber = String(cardContent.cardCollectorNumber).padStart(3, '0');
    // Set card set name to upper case
    const formattedCardSetName = cardContent.cardSet.toUpperCase();

    // Create new div for each of the cards in the cards array
    const div = document.createElement("div");
    div.classList.add("card-item");

    div.innerHTML = `
    <img src="${cardContent.cardLink}"
              alt="${cardContent.cardName}"
            />
            <div class="card-item-contents">
              <div class="card-item-set-collector-number-name">
                <p class="card-item-set-collector-number">${formattedCardSetName} | ${paddedCollectorNumber}</p>
                <p class="card-item-name">${cardContent.cardName}</p>
              </div>
              <div>
                ${cardContent.cardDesc}
              </div>
            </div>
    `;
    cardsDisplayContent.append(div);
  });
}

// Detect dropdown value change and sort the cards based on the cards' collector number
function sortCardOrder() {
  const dropdown = document.getElementById(
    "sort-card-order"
  ) as HTMLSelectElement;

  dropdown.addEventListener("change", (event) => {
    const selectedElement = event.target as HTMLSelectElement;
    const selectedValue = selectedElement.value;

    if (selectedValue === "ascending") {
      cards.sort((a, b) => a.cardCollectorNumber - b.cardCollectorNumber);
      displayCardContent();
    } else if (selectedValue === "descending") {
      cards.sort((a, b) => b.cardCollectorNumber - a.cardCollectorNumber);
      displayCardContent();
    }
  });
}

displayCardContent();
sortCardOrder();
