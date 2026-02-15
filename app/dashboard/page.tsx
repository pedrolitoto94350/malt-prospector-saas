import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Mail, TrendingUp, Globe, Plus, Download, Upload } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord</h1>
          <p className="text-gray-600">Bienvenue sur votre espace de prospection Malt</p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouveau prospect
          </Button>
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Importer
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Prospects</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-green-600">+12% ce mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Campagnes actives</CardTitle>
            <Mail className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-gray-600">3 en attente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taux de conversion</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2%</div>
            <p className="text-xs text-green-600">+0.8% vs dernier mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sites vendus</CardTitle>
            <Globe className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-gray-600">€24,800 de CA</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>Démarrer une nouvelle action en quelques clics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Lancer une campagne email
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exporter les prospects
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Scanner Malt pour nouveaux profils
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Globe className="mr-2 h-4 w-4" />
              Créer un site démo
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Prospects récents</CardTitle>
            <CardDescription>Vos derniers contacts ajoutés</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Marie Dubois", company: "Artisan Ébéniste", status: "Nouveau", date: "Aujourd'hui" },
                { name: "Jean Martin", company: "Plombier Paris", status: "Contacté", date: "Hier" },
                { name: "Sophie Leroy", company: "Électricienne", status: "Intéressé", date: "2 jours" },
                { name: "Thomas Petit", company: "Menuisier", status: "Converti", date: "1 semaine" },
              ].map((prospect, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{prospect.name}</p>
                    <p className="text-sm text-gray-600">{prospect.company}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      prospect.status === 'Converti' ? 'bg-green-100 text-green-800' :
                      prospect.status === 'Intéressé' ? 'bg-blue-100 text-blue-800' :
                      prospect.status === 'Contacté' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {prospect.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{prospect.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* API Integration Card */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Intégration Malt API</CardTitle>
          <CardDescription>Connectez votre compte Malt pour automatiser la prospection</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-blue-900">API Malt</h3>
                <p className="text-blue-700 text-sm mt-1">
                  Importez automatiquement les profils d'artisans depuis la plateforme Malt
                </p>
              </div>
              <Button variant="outline" className="border-blue-300 text-blue-700">
                Configurer l'API
              </Button>
            </div>
            <div className="mt-4 text-sm text-blue-600">
              <p>• Récupération automatique des profils par métier</p>
              <p>• Filtrage par localisation et compétences</p>
              <p>• Mise à jour quotidienne des données</p>
              <p>• Export vers votre CRM</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}