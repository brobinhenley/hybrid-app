#!/bin/bash

echo "🚀 Configuration de l'application hybride AngularJS → Angular 21"
echo ""

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dépendances installées avec succès!"
    echo ""
    echo "🎉 Configuration terminée!"
    echo ""
    echo "Pour démarrer l'application, exécutez:"
    echo "  npm start"
    echo ""
    echo "L'application sera accessible sur http://localhost:4200"
    echo ""
    echo "📚 Documentation disponible dans:"
    echo "  - README.md"
    echo "  - MIGRATION_GUIDE.md"
    echo "  - INTEROPERABILITY.md"
else
    echo ""
    echo "❌ Erreur lors de l'installation des dépendances"
    echo "Consultez les logs ci-dessus pour plus d'informations"
    exit 1
fi
