import SeoPageLayout from "@/components/SeoPageLayout";
import { Metadata } from "next"
import { localeAlternates } from "@/lib/seo";

const TITLE = "Juegos para Jugar con Amigos Online, Gratis y Sin Descargar"
const DESCRIPTION =
  "Juegos para jugar con amigos en casa o por videollamada: el juego del impostor online, gratis en el navegador, de 3 a 25 jugadores, sin descargas ni cuentas."

export const metadata: Metadata = {
  alternates: localeAlternates("/seo/es/juegos-para-jugar-con-amigos"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "es_ES",
    url: "https://guesshh.com/seo/es/juegos-para-jugar-con-amigos",
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – juego del impostor para jugar con amigos" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guesshh",
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const faqs = [
  {
    q: "¿Qué es el juego del impostor?",
    a: "Es un juego de deducción social: todos reciben la misma palabra secreta menos uno, el impostor (en Guesshh se llama el Espía). Con preguntas y respuestas el grupo intenta descubrirlo, y él intenta pasar desapercibido o adivinar la palabra.",
  },
  {
    q: "¿Hay que descargar una aplicación?",
    a: "No. Guesshh funciona en Safari, Chrome y cualquier navegador moderno, desde el teléfono, la tableta o el ordenador. Si quieres, puedes añadirlo a la pantalla de inicio y usarlo como una app.",
  },
  {
    q: "¿Se puede jugar online con amigos a distancia?",
    a: "Sí. Cada uno entra en la misma sala desde su teléfono y la conversación sigue en la videollamada de siempre (Zoom, Discord, WhatsApp). Guesshh no incluye chat de voz ni vídeo. La Fase de Secuencia, en la que cada jugador añade una palabra a la descripción en pantalla, funciona muy bien a distancia.",
  },
  {
    q: "¿Cuántas personas pueden jugar?",
    a: "De 3 a 25 jugadores en la misma sala. En grupos grandes el anfitrión puede poner más de un impostor.",
  },
  {
    q: "¿Sirve para conocer gente?",
    a: "Sirve para romper el hielo en un grupo donde no todos se conocen, porque todos hablan desde la primera ronda. Las salas son privadas y solo se entra con el código o el QR: no empareja a desconocidos por internet.",
  },
  {
    q: "¿Está en español?",
    a: "Sí. Todas las palabras están en español, inglés, griego, alemán, francés e italiano. El anfitrión elige el idioma de la sala.",
  },
  {
    q: "¿Es gratis?",
    a: "Sí, se juega gratis con tres categorías: Comida & Bebidas, Películas & TV y Objetos cotidianos. Un pase Premium opcional desbloquea las 17 categorías y las 1.390 palabras, desde 2,99 € por 3 días.",
  },
];

export default function JuegosConAmigosPage() {
  return (
    <SeoPageLayout
      path="/seo/es/juegos-para-jugar-con-amigos"
      updated="2026-12-14"
      title="Juegos para Jugar con Amigos: el Juego del Impostor Online"
      subtitle="¿Estás con amigos en casa, en una fiesta o en videollamada y nadie sabe a qué jugar? Abre Guesshh en el navegador y empieza en un minuto. De 3 a 25 jugadores, sin descargar nada y sin crear cuentas."
      lang="es"
      playButtonText="Juega Gratis Ahora"
      backButtonText="Volver al Inicio"
      faqs={faqs}
      related={[
        { label: "Giochi di Gruppo (Italiano)", href: "/seo/it/giochi-da-fare-in-gruppo" },
        { label: "Jeux Entre Amis (Français)", href: "/seo/fr/jeux-entre-amis" },
        { label: "Partyspiele für Gruppen (Deutsch)", href: "/seo/de/partyspiele-fuer-gruppen" },
        { label: "Παιχνίδια με Φίλους (Ελληνικά)", href: "/seo/el/paixnidia-me-filous" },
        { label: "Games to Play With Friends (English)", href: "/seo/en/games-to-play-with-friends" },
      ]}
    >
      <h2>Juegos para jugar con amigos: ideas rápidas</h2>
      <ul>
        <li><strong>Sin nada:</strong> mímica, Verdad o reto, Dos verdades y una mentira, ¿Quién soy? con el nombre pegado en la frente.</li>
        <li><strong>Con cartas o un tablero:</strong> Lobo (o Mafia), Tabú, Pictionary, Uno.</li>
        <li><strong>Con el teléfono, también a distancia:</strong> juegos online con amigos como Guesshh, donde cada uno usa su propia pantalla.</li>
      </ul>
      <p>
        Si buscas un juego de amigos que todos puedan abrir al momento, sin instalar nada, Guesshh está pensado
        justo para eso: es el juego del impostor de toda la vida, pero en el teléfono.
      </p>

      <h2>Por qué el juego del impostor funciona tan bien en grupo</h2>
      <p>
        Los juegos de mesa son geniales, pero hay que prepararlos y explicar reglas largas. En los juegos de deducción
        social solo tienes que descubrir quién está mintiendo: se explican en un minuto, todos participan en cada turno y
        cada ronda dura pocos minutos. Por eso son buenos juegos para conocer gente en una fiesta o con amigos de amigos:
        nadie se queda callado en un rincón. El problema es que muchas versiones obligan a todo el grupo a descargar una
        app y registrarse antes de empezar.
      </p>

      <h2>Guesshh: el juego del impostor que no hay que descargar</h2>
      <p>Guesshh es una alternativa a juegos como Spyfall o Lobo, pero se juega desde el teléfono:</p>
      <ul>
        <li><strong>Sin descargas:</strong> un jugador crea la sala y los demás escriben el código de 6 letras o escanean el código QR para entrar.</li>
        <li><strong>De 3 a 25 jugadores:</strong> sirve igual para una cena tranquila que para una fiesta grande.</li>
        <li><strong>Varios impostores:</strong> en grupos grandes, añade un segundo Espía para que haya más sospechas.</li>
        <li><strong>Un solo teléfono:</strong> si no todos tienen conexión, se puede pasar el mismo teléfono de mano en mano.</li>
        <li><strong>En español:</strong> todas las palabras están traducidas y el anfitrión elige el idioma de la sala.</li>
      </ul>

      <h2>Cómo se juega</h2>
      <ol>
        <li>Todos reciben la misma palabra secreta en su pantalla, menos el Espía, que es el impostor.</li>
        <li>Por turnos, cada jugador le hace una pregunta a otro sobre la palabra.</li>
        <li>Las respuestas deben demostrar que conoces la palabra sin ponérsela fácil al Espía, que está escuchando.</li>
        <li>Cuando se acaba el tiempo de discusión (de 1 a 10 minutos), todos votan quién creen que es el Espía.</li>
        <li>Si lo atrapan, tiene una última oportunidad: si adivina la palabra secreta, gana igualmente.</li>
      </ol>

      <h3>Un ejemplo de ronda</h3>
      <p>
        La categoría es Comida &amp; Bebidas y la palabra es <strong>Paella</strong>. Lucía le pregunta a Diego:
        &ldquo;¿Cuándo la comes?&rdquo;. Diego: &ldquo;Los domingos, en familia.&rdquo;. Diego le pregunta a Sofía, que
        es el Espía: &ldquo;¿La harías tú en casa?&rdquo;. Sofía, que no tiene ni idea: &ldquo;Depende de las
        ganas que tenga.&rdquo;. Una respuesta que vale para casi cualquier comida: el grupo vota a Sofía, pero ella ha
        estado atenta a todo (domingos, en familia, cocinarla en casa) y se arriesga a adivinar la palabra.
      </p>

      <h2>Juegos online con amigos, cada uno desde su casa</h2>
      <p>
        Para jugar con amigos que están lejos, abre una videollamada en Zoom, Discord o WhatsApp, comparte el código de
        la sala y que cada uno entre desde su teléfono. Activa la <strong>Fase de Secuencia</strong>: antes de la
        discusión, cada jugador añade una palabra a una descripción que se va formando en pantalla, así nadie se pisa al
        hablar y se juega bien aunque la conexión vaya lenta.
      </p>

      <h2>Ajustes según el tamaño del grupo</h2>
      <table>
        <thead>
          <tr>
            <th>Grupo</th>
            <th>Recomendación</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3 o 4 jugadores</td>
            <td>Un Espía, 3 minutos de discusión y Modo fácil si alguien juega por primera vez.</td>
          </tr>
          <tr>
            <td>De 5 a 10 jugadores</td>
            <td>Un Espía, 5 minutos de discusión, dificultad Estándar.</td>
          </tr>
          <tr>
            <td>Más de 10 jugadores</td>
            <td>Dos o más impostores y más tiempo de discusión, para que todos puedan hablar.</td>
          </tr>
        </tbody>
      </table>
      <p>
        En Modo fácil el Espía ve una pista sobre la palabra; en Estándar no ve nada. Es una buena forma de equilibrar
        la partida cuando hay jugadores nuevos.
      </p>

      <h2>Gratis o Premium</h2>
      <p>
        Se juega gratis, con todos los ajustes, usando tres categorías: <strong>Comida &amp; Bebidas</strong>,{" "}
        <strong>Películas &amp; TV</strong> y <strong>Objetos cotidianos</strong>. El pase Premium es opcional:
        desbloquea las 17 categorías, las 1.390 palabras y el modo Aleatorio, desde 2,99 € por 3 días, perfecto
        para una sola fiesta.
      </p>
    </SeoPageLayout>
  );
}
