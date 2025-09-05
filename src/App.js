import React, { Component } from "react";
import maPhoto from "./assets/images/saliou.jpg"; // Import de l'image locale

class App extends Component {
  constructor(props) {
    super(props);
    // Définition de l'état initial (state)
    this.state = {
      person: {
        fullName: "Saliou Sene",
        bio: "Je suis un développeur passionné par React et les technologies web. J'adore créer des applications interactives et améliorer l'expérience utilisateur grâce à un code propre et efficace.",
        imgSrc: maPhoto,
        profession: "Développeur Full-Stack spécialisé dans les applications web et mobiles",
      },
      show: false,         // Booléen pour afficher/masquer le profil
      timeSinceMount: 0,   // Compteur du temps écoulé depuis le montage
    };
  }

  // Cycle de vie : exécuté après le montage du composant
  componentDidMount() {
    // On démarre un intervalle qui incrémente "timeSinceMount" chaque seconde
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  // Cycle de vie : exécuté juste avant le démontage du composant
  componentWillUnmount() {
    // On nettoie l'intervalle pour éviter les fuites mémoire
    clearInterval(this.interval);
  }

  // Fonction qui inverse la valeur de "show" (afficher/masquer le profil)
  toggleShow = () => {
    this.setState((prevState) => ({
      show: !prevState.show,
    }));
  };

  render() {
    // Déstructuration de l'état pour plus de lisibilité
    const { person, show, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "30px", fontFamily: "Arial, sans-serif" }}>
        {/* Bouton pour afficher/masquer le profil */}
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#007BFF",
            color: "white",
          }}
        >
          {show ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {/* Indicateur visuel de l'état */}
        <p style={{ fontWeight: "bold", marginTop: "10px", fontSize: "18px" }}>
          {show ? "✅ Profil visible" : "❌ Profil masqué"}
        </p>

        {/* Affichage du profil seulement si "show === true" */}
        {show && (
          <div
            style={{
              marginTop: "20px",
              display: "inline-block",
              padding: "15px",
              border: "2px solid #007BFF",
              borderRadius: "15px",
              maxWidth: "300px",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              backgroundColor: "#f9f9f9",
            }}
          >
            {/* Photo de profil */}
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ borderRadius: "50%", width: "150px", marginBottom: "15px" }}
            />
            {/* Nom */}
            <h2 style={{ margin: "10px 0" }}>{person.fullName}</h2>
            {/* Profession */}
            <p style={{ fontSize: "16px", fontWeight: "bold", margin: "10px 0" }}>
              Profession : {person.profession}
            </p>
            {/* Biographie */}
            <p style={{ fontSize: "14px", lineHeight: "1.6", marginTop: "10px" }}>
              {person.bio}
            </p>
          </div>
        )}

        {/* Affichage du compteur du temps écoulé */}
        <h3 style={{ marginTop: "20px" }}>
          Temps écoulé depuis le montage : {timeSinceMount} secondes
        </h3>
      </div>
    );
  }
}

export default App;
