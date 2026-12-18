// Exemple pour le pack de l’onglet Audio.
// Si tu utilises tes propres sons, remplace le numéro 3 par leur ID.
// Désactive « Jouer au lancement » pour confier la musique au code.
void game_start(void) {
    play_music(0);
    hud("F - effet sonore    G - musique    H - silence musical");
}
void game_update(float dt) {
    static int f, g, h;
    int effect = key_down('F'), start = key_down('G'), stop = key_down('H');
    if (effect && !f) play_audio(3);
    if (start && !g) play_music(0);
    if (stop && !h) stop_music();
    f = effect;
    g = start;
    h = stop;
}
