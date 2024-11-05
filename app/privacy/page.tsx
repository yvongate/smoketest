import Header from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  const lastUpdated = new Date().toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader className="bg-muted">
            <CardTitle className="text-3xl font-bold text-center">
              Politique de Confidentialité
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Date de dernière mise à jour : {lastUpdated}
            </p>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none p-8">
            <p>
              Bienvenue sur Infrench. Cette politique de confidentialité
              explique comment nous collectons, utilisons, et protégeons vos
              informations personnelles lorsque vous utilisez notre application.
              En utilisant Infrench, vous acceptez les pratiques décrites dans
              cette politique de confidentialité.
            </p>

            <h2 className="text-xl font-semibold mt-6">
              1. Informations Collectées
            </h2>
            <p>
              Nous recueillons des informations pour fournir et améliorer nos
              services. Voici les types d'informations que nous collectons :
            </p>

            <h3 className="text-lg font-semibold mt-4">
              a. Informations fournies par l'utilisateur :
            </h3>
            <ul>
              <li>
                Informations de contact : Lorsque vous vous inscrivez, nous
                recueillons votre adresse e-mail et d'autres informations de
                contact.
              </li>
              <li>
                Contenu des vidéos : Infrench traite les vidéos que vous
                téléchargez pour traduire et ajouter des sous-titres en
                français.
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-4">
              b. Informations techniques :
            </h3>
            <ul>
              <li>
                Données de connexion : Nous collectons des informations sur
                votre utilisation de notre application, y compris les adresses
                IP, le type d'appareil, le système d'exploitation, et le
                navigateur que vous utilisez.
              </li>
              <li>
                Cookies : Nous utilisons des cookies pour améliorer l'expérience
                utilisateur, analyser le trafic et personnaliser le contenu.
              </li>
            </ul>

            <h2 className="text-xl font-semibold mt-6">
              2. Utilisation des Informations
            </h2>
            <p>Les informations collectées sont utilisées pour :</p>
            <ul>
              <li>
                Fournir et personnaliser les services de traduction et
                sous-titrage en français,
              </li>
              <li>Améliorer l'expérience utilisateur de l'application,</li>
              <li>
                Communiquer avec vous pour le support, les mises à jour, et des
                informations pertinentes,
              </li>
              <li>
                Respecter nos obligations légales et prévenir toute activité
                frauduleuse.
              </li>
            </ul>

            <h2 className="text-xl font-semibold mt-6">
              3. Partage des Informations
            </h2>
            <p>
              Nous ne vendons ni ne louons vos informations personnelles à des
              tiers. Toutefois, nous pouvons partager vos informations avec :
            </p>
            <ul>
              <li>
                Des fournisseurs de services qui nous aident à fournir notre
                service, sous réserve d'obligations de confidentialité,
              </li>
              <li>
                Des autorités légales lorsque la loi l'exige, dans le cadre
                d'une enquête ou pour protéger les droits, la sécurité et
                l'intégrité d'Infrench.
              </li>
            </ul>

            <h2 className="text-xl font-semibold mt-6">
              4. Sécurité des Données
            </h2>
            <p>
              Nous mettons en place des mesures de sécurité techniques et
              organisationnelles pour protéger vos informations contre toute
              perte, mauvaise utilisation, accès non autorisé, divulgation,
              altération ou destruction.
            </p>

            <h2 className="text-xl font-semibold mt-6">
              5. Conservation des Données
            </h2>
            <p>
              Vos informations personnelles sont conservées aussi longtemps que
              nécessaire pour fournir nos services, pour nos intérêts légitimes
              ou pour respecter nos obligations légales. Vous pouvez demander la
              suppression de vos informations en nous contactant.
            </p>

            <h2 className="text-xl font-semibold mt-6">
              6. Modifications de la Politique de Confidentialité
            </h2>
            <p>
              Nous nous réservons le droit de mettre à jour cette politique de
              confidentialité à tout moment. Toute modification sera publiée sur
              cette page, et nous vous informerons par e-mail ou par
              notification sur l'application en cas de changement important.
            </p>

            <h2 className="text-xl font-semibold mt-6">7. Contact</h2>
            <p>
              Pour toute question ou préoccupation concernant cette politique de
              confidentialité, veuillez nous contacter :
            </p>
            <p>
              E-mail :{" "}
              <a
                href="mailto:Kouahoyvonmail@gmail.com"
                className="text-primary hover:underline"
              >
                Kouahoyvonmail@gmail.com
              </a>
            </p>

            <p className="mt-6">
              Merci d'avoir choisi Infrench. Nous nous engageons à respecter
              votre vie privée et à protéger vos informations.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
