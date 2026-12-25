// Home page copy. Adds to the apps' copy; site.js merges it into its own.
window.siteCopy = window.siteCopy || {};
const highbirdCopy = {
  "en": {
    "meta.homeTitle": "Highbird Games — Colorful games for small breaks",
    "nav.otc": "Off the Clock",
    "meta.homeDescription": "Highbird Games makes colorful games for small breaks. See Off the Clock, plus the apps Keyframe and Focus Flow.",
    "hb.title": "Colorful games for small breaks.",
    "hb.intro": "Now playing: Off the Clock, an idle hero game set in a lab after hours. Take a look through the bird’s eye.",
    "otc.meet": "See the game",
    "otc.play": "Play in your browser ↗",
    "otc.category": "IDLE HERO GAME · WEB",
    "otc.card": "Build a night crew and take back the lab, floor by floor.",
    "otc.explore": "Explore the game",
    "footer.otcLabel": "Off the Clock links"
  },
  "tr": {
    "meta.homeTitle": "Highbird Games — Kısa molalar için renkli oyunlar",
    "nav.otc": "Off the Clock",
    "meta.homeDescription": "Highbird Games kısa molalar için renkli oyunlar yapar. Off the Clock’u gör, Keyframe ve Focus Flow uygulamalarına da bak.",
    "hb.title": "Kısa molalar için renkli oyunlar.",
    "hb.intro": "Şimdi sahnede Off the Clock var: mesai bitince laboratuvarda geçen bir kahraman oyunu. Kuşun gözünden içeri bak.",
    "otc.meet": "Oyunu gör",
    "otc.play": "Tarayıcıda oyna ↗",
    "otc.category": "IDLE KAHRAMAN OYUNU · WEB",
    "otc.card": "Gece ekibini kur, laboratuvarı kat kat geri al.",
    "otc.explore": "Oyunu keşfet",
    "footer.otcLabel": "Off the Clock bağlantıları"
  },
  "es": {
    "meta.homeTitle": "Highbird Games — Juegos llenos de color para pausas cortas",
    "nav.otc": "Off the Clock",
    "meta.homeDescription": "Highbird Games hace juegos llenos de color para pausas cortas. Conoce Off the Clock y las apps Keyframe y Focus Flow.",
    "hb.title": "Juegos llenos de color para pausas cortas.",
    "hb.intro": "Ya puedes jugar Off the Clock, un juego idle de héroes en un laboratorio fuera de horario. Míralo a través del ojo del ave.",
    "otc.meet": "Ver el juego",
    "otc.play": "Jugar en el navegador ↗",
    "otc.category": "JUEGO IDLE DE HÉROES · WEB",
    "otc.card": "Forma tu equipo nocturno y recupera el laboratorio piso por piso.",
    "otc.explore": "Descubrir el juego",
    "footer.otcLabel": "Enlaces de Off the Clock"
  },
  "fr": {
    "meta.homeTitle": "Highbird Games — Des jeux colorés pour les petites pauses",
    "nav.otc": "Off the Clock",
    "meta.homeDescription": "Highbird Games crée des jeux colorés pour les petites pauses. Découvrez Off the Clock et les applis Keyframe et Focus Flow.",
    "hb.title": "Des jeux colorés pour les petites pauses.",
    "hb.intro": "À l’affiche : Off the Clock, un jeu idle de héros dans un labo après la fermeture. Jetez un coup d’œil par l’œil de l’oiseau.",
    "otc.meet": "Voir le jeu",
    "otc.play": "Jouer dans le navigateur ↗",
    "otc.category": "JEU IDLE DE HÉROS · WEB",
    "otc.card": "Formez l’équipe de nuit et reprenez le labo, étage par étage.",
    "otc.explore": "Découvrir le jeu",
    "footer.otcLabel": "Liens Off the Clock"
  },
  "pt": {
    "meta.homeTitle": "Highbird Games — Jogos coloridos para pausas curtas",
    "nav.otc": "Off the Clock",
    "meta.homeDescription": "A Highbird Games faz jogos coloridos para pausas curtas. Conheça Off the Clock e os apps Keyframe e Focus Flow.",
    "hb.title": "Jogos coloridos para pausas curtas.",
    "hb.intro": "Já dá para jogar Off the Clock, um jogo idle de heróis em um laboratório depois do expediente. Espie pelo olho do pássaro.",
    "otc.meet": "Ver o jogo",
    "otc.play": "Jogar no navegador ↗",
    "otc.category": "JOGO IDLE DE HERÓIS · WEB",
    "otc.card": "Monte a equipe da noite e retome o laboratório, andar por andar.",
    "otc.explore": "Conhecer o jogo",
    "footer.otcLabel": "Links do Off the Clock"
  }
};
Object.keys(highbirdCopy).forEach((language) => {
  window.siteCopy[language] = Object.assign(window.siteCopy[language] || {}, highbirdCopy[language]);
});
