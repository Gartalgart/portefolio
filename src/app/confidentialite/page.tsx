import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legal, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Confidentialité — ${site.brand}`,
  description: "Quelles données le formulaire de contact et la prospection par e-mail utilisent, pourquoi, combien de temps, et vos droits.",
  alternates: { canonical: "/confidentialite" },
};

export default function Confidentialite() {
  return (
    <LegalPage title="Confidentialité" intro="Ce que le formulaire de contact collecte, comment RD-Solutions prospecte par e-mail, et comment exercer vos droits.">
      <section aria-labelledby="responsable">
        <h2 id="responsable">Responsable du traitement</h2>
        <p>
          {legal.publisher}, joignable à <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>

      <section aria-labelledby="collecte">
        <h2 id="collecte">Ce qui est collecté, et pourquoi</h2>
        <p>
          Lorsque vous utilisez le formulaire de contact, vous transmettez votre nom, votre adresse email et le message que vous
          rédigez. Ces informations servent uniquement à comprendre votre demande et à y répondre. Elles ne sont ni revendues, ni
          utilisées pour vous envoyer des messages que vous n&apos;avez pas demandés.
        </p>
        <p>
          Base légale : les mesures prises à votre demande avant un éventuel contrat (article 6.1.b du RGPD).
        </p>
        <p>
          Le message est acheminé par email via le prestataire {legal.mailer.name} (
          <a href={legal.mailer.url}>politique de confidentialité</a>), puis reçu et lu par {legal.publisher} uniquement.
        </p>
        <p>
          Pour empêcher les envois répétés par des robots, l&apos;adresse IP de l&apos;expéditeur est comparée aux envois des dix
          dernières minutes. Elle n&apos;est gardée qu&apos;en mémoire, quelques minutes, et n&apos;est ni enregistrée ni associée à
          votre demande. Base légale : l&apos;intérêt légitime à protéger le formulaire contre les abus (article 6.1.f du RGPD).
        </p>
      </section>

      <section aria-labelledby="prospection">
        <h2 id="prospection">Prospection commerciale</h2>
        <p>
          {site.brand} contacte par e-mail des entreprises, artisans, commerçants et collectivités dont la présence en ligne
          pourrait être améliorée, pour leur proposer une maquette de site internet.
        </p>
        <p>
          Données utilisées : le nom de l&apos;établissement, son adresse e-mail professionnelle, son téléphone, son adresse, son
          site internet et sa note Google. Elles proviennent uniquement de sources publiques : le site de l&apos;établissement,
          Google Maps et l&apos;annuaire officiel des entreprises.
        </p>
        <p>
          Base légale : l&apos;intérêt légitime de {site.brand} à présenter son activité à des professionnels, pour un message en
          rapport avec leur métier (article 6.1.f du RGPD).
        </p>
        <ul>
          <li>Jamais plus de deux messages par établissement.</li>
          <li>Aucun pixel ni suivi d&apos;ouverture dans les e-mails.</li>
          <li>Aucune revente des données.</li>
        </ul>
        <p>
          Outils utilisés : les e-mails partent par la messagerie d&apos;OVH (France). La recherche s&apos;appuie sur Google
          (Google Maps). La rédaction des messages est assistée par un outil d&apos;intelligence artificielle d&apos;Anthropic, une
          société américaine (clauses contractuelles types de la Commission européenne).
        </p>
        <p>
          Durée de conservation : trois ans après le dernier contact. Si vous refusez d&apos;être contacté, votre adresse est
          conservée dans une liste d&apos;opposition, à cette seule fin.
        </p>
        <p>
          Vous opposer : répondez simplement « stop » à notre message, ou écrivez à{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Votre demande est prise en compte sous 48 heures et vous ne serez
          plus contacté.
        </p>
      </section>

      <section aria-labelledby="transferts">
        <h2 id="transferts">Transfert hors de l&apos;Union européenne</h2>
        <p>
          Les deux prestataires techniques du site, {legal.host.name} (hébergement) et {legal.mailer.name} (acheminement des
          emails), sont des sociétés américaines : votre demande peut être traitée aux États-Unis. Ces deux sociétés déclarent
          adhérer au cadre de protection des données UE–États-Unis (Data Privacy Framework) et prévoient les clauses contractuelles
          types de la Commission européenne.
        </p>
      </section>

      <section aria-labelledby="duree">
        <h2 id="duree">Durée de conservation</h2>
        <p>
          Votre demande est conservée le temps de la traiter. Sans suite donnée, elle est supprimée au plus tard {legal.retention}.
          Si un projet démarre, les échanges sont conservés pendant la durée de la relation puis le temps des obligations légales.
        </p>
      </section>

      <section aria-labelledby="cookies">
        <h2 id="cookies">Cookies et mesure d&apos;audience</h2>
        <p>
          Ce site ne dépose aucun cookie et n&apos;utilise aucun outil de mesure d&apos;audience. Rien n&apos;est mémorisé dans votre
          navigateur.
        </p>
        <p>
          Les liens de la section Réalisations ouvrent les sites présentés dans un nouvel onglet : chacun applique alors sa propre
          politique de cookies.
        </p>
      </section>

      <section aria-labelledby="hebergement">
        <h2 id="hebergement">Hébergement</h2>
        <p>
          Le site est hébergé par {legal.host.name} ({legal.host.address}). Les journaux techniques du serveur (adresse IP, pages
          consultées) sont gérés par l&apos;hébergeur pour la sécurité et le bon fonctionnement du service.
        </p>
      </section>

      <section aria-labelledby="droits">
        <h2 id="droits">Vos droits</h2>
        <p>
          Vous pouvez demander à accéder aux données qui vous concernent, les corriger, les faire supprimer, en limiter le
          traitement, vous y opposer ou en demander la portabilité. Il suffit d&apos;écrire à{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Si vous estimez que vos droits ne sont pas respectés, vous pouvez
          saisir la CNIL (<a href="https://www.cnil.fr">cnil.fr</a>).
        </p>
      </section>
    </LegalPage>
  );
}
