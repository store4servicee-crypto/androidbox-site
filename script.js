function commander() {
  const message = encodeURIComponent(
    "Bonjour, je veux commander l'Android Box 4K au prix de 49 000 FCFA."
  );
  const numeroWhatsApp = "0000000000"; // remplace par ton numéro
  window.open(`https://wa.me/${numeroWhatsApp}?text=${message}`, "_blank");
}
