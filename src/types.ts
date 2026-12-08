export type AppView = 'library' | 'cover' | 'story' | 'games';

export type BookId =
  | 'train-rouge'
  | 'chatouilleur-fou'
  | 'chaussures-sami'
  | 'cailloux-lou'
  | 'mains-mila'
  | 'petit-ours-ami'
  | 'herisson-tresor'
  | 'pont-noa-theo'
  | 'secret-petit-lapin'
  | 'baton-taupe'
  | 'tour-gaston-chloe'
  | 'petit-guerrier-joie'
  | 'petit-guerrier-tristesse'
  | 'petit-guerrier-colere'
  | 'petit-guerrier-peur'
  | 'petit-guerrier-decu'
  | 'petit-guerrier-fier'
  | 'petit-guerrier-calme'
  | 'petit-guerrier-tendresse'
  | 'petit-guerrier-emerveille'
  | 'petit-guerrier-reconnaissant'
  | 'espace-emotions'
  | 'espace-mots'
  | 'espace-robot-empathie'
  | 'espace-differences'
  | 'espace-vrai-ami'
  | 'espace-dire-non'
  | 'espace-demander-aide'
  | 'espace-inclure'
  | 'espace-gentillesse'
  | 'espace-regles';

export type AgeSection = 'petite-section' | 'moyenne-section' | 'grande-section';

export type GameId = 'game1' | 'game2' | 'game3';

export type TrainSceneKey =
  | 'classroom_train'
  | 'leo_grabs'
  | 'mia_approaches'
  | 'leo_pushes'
  | 'mia_cries'
  | 'leo_alone'
  | 'leo_apologizes'
  | 'wagon_click'
  | 'together_finale'
  | 'train_station_finale';

export type TickleSceneKey =
  | 'playground_intro'
  | 'tickle_laugh'
  | 'tickle_more'
  | 'zoe_asks_stop'
  | 'noe_ignores'
  | 'zoe_red_stop'
  | 'noe_stops_looks'
  | 'noe_apologizes'
  | 'zoe_breathes_ball'
  | 'ball_together';

export type SamiSceneKey =
  | 'sami_arrives'
  | 'tom_points_laughs'
  | 'sami_embarrassed'
  | 'teacher_asks'
  | 'sami_explains'
  | 'sun_and_sky'
  | 'tom_dino_socks'
  | 'class_differences'
  | 'sami_walk_proud'
  | 'sami_circle_dance';

export type LouSceneKey =
  | 'lou_builds_tower'
  | 'leo_mean_words'
  | 'heavy_pebble'
  | 'lou_sits_sad'
  | 'nina_encourages'
  | 'gentle_feather'
  | 'nina_purple_cube'
  | 'tower_complete'
  | 'lou_kind_words_card'
  | 'lou_nina_high_five';

export type MilaHandsSceneKey =
  | 'dino_corner_intro'
  | 'jules_taps_paf'
  | 'mila_red_hand'
  | 'jules_uneasy_mila_sad'
  | 'teacher_gentle_hand'
  | 'jules_asks_politely'
  | 'mila_smiles_turn'
  | 'gentle_hands_finale'
  | 'jules_waits_patient'
  | 'hands_care_celebration';

export type ForestSceneKey =
  | 'forest_rocks'
  | 'lila_alone_tree'
  | 'gaspard_asks'
  | 'lila_not_fast'
  | 'gaspard_hide_seek'
  | 'yellow_bush_found'
  | 'lila_hides_slope'
  | 'friends_under_tree'
  | 'forest_count_three'
  | 'forest_invite_others';

export type HedgehogSceneKey =
  | 'treasure_path_intro'
  | 'frog_ploc_surprise'
  | 'open_chest_crac'
  | 'crowns_joy'
  | 'crown_pride'
  | 'frog_hug_calm'
  | 'mud_crown_oops'
  | 'puddle_rinse_clean'
  | 'all_emotions_finale'
  | 'treasure_back_to_class';

export type SlideBridgeSceneKey =
  | 'theo_heavy_crate'
  | 'boum_balls_grass'
  | 'noa_offers_help'
  | 'theo_says_yes'
  | 'noa_gathers_balls'
  | 'both_hold_crate'
  | 'lift_light_feather'
  | 'slide_balls_together'
  | 'slide_climb_steps'
  | 'slide_high_five_end';

export type RabbitSecretSceneKey =
  | 'rabbit_puzzle_dog'
  | 'rabbit_trembling_voice'
  | 'rabbit_remembers_teacher'
  | 'rabbit_trots_bench'
  | 'rabbit_asks_help'
  | 'teacher_kneels_smiles'
  | 'teacher_helps_puzzle'
  | 'rabbit_breathes_safe'
  | 'rabbit_shows_finished'
  | 'rabbit_plays_peace';

export type TalkingStickSceneKey =
  | 'circle_stars_rug'
  | 'everyone_talks_once'
  | 'lucas_lowers_head'
  | 'mole_talking_stick'
  | 'talking_stick_rule'
  | 'lucas_bike_dad'
  | 'anais_strawberry_ice'
  | 'everyone_has_turn'
  | 'paul_dog_story'
  | 'circle_stars_glow';

export type CastleRepairSceneKey =
  | 'castle_blocks_crash'
  | 'gaston_blames_chloe'
  | 'chloe_blames_gaston'
  | 'both_angry_apart'
  | 'gaston_breathes_calm'
  | 'gaston_yellow_brick'
  | 'chloe_accepts_apology'
  | 'strong_castle_together'
  | 'castle_flag_top'
  | 'castle_friends_smile';

export type PetitWarriorSceneKey =
  | 'pg_joie_fire_drum'
  | 'pg_joie_drum_crowns'
  | 'pg_joie_dance_circle'
  | 'pg_joie_basket_laugh'
  | 'pg_joie_light_heart'
  | 'pg_joie_wake_morning'
  | 'pg_joie_crown_wear'
  | 'pg_joie_clap_circle'
  | 'pg_joie_evening_lantern'
  | 'pg_joie_friends_hug'
  | 'pg_tristesse_lost_shield'
  | 'pg_tristesse_stone_tear'
  | 'pg_tristesse_bard_dog'
  | 'pg_tristesse_bush_found'
  | 'pg_tristesse_gentle_smile'
  | 'pg_tristesse_play_meadow'
  | 'pg_tristesse_look_tall_grass'
  | 'pg_tristesse_bard_song'
  | 'pg_tristesse_friend_searches'
  | 'pg_tristesse_shield_home'
  | 'pg_colere_apple_crate'
  | 'pg_colere_fists_red'
  | 'pg_colere_stomp_breathe'
  | 'pg_colere_cloud_flies'
  | 'pg_colere_share_apple'
  | 'pg_colere_tall_crate_reach'
  | 'pg_colere_roll_far'
  | 'pg_colere_words_not_hit'
  | 'pg_colere_pick_calm'
  | 'pg_colere_two_halves_smile'
  | 'pg_peur_wind_leaves'
  | 'pg_peur_wide_eyes'
  | 'pg_peur_adult_squirrel'
  | 'pg_peur_squirrel_sun'
  | 'pg_peur_safe_village'
  | 'pg_peur_quiet_square'
  | 'pg_peur_hear_rustle'
  | 'pg_peur_reach_adult_hand'
  | 'pg_peur_acorn_laugh'
  | 'pg_peur_brave_walk'
  | 'pg_decu_picnic_plan'
  | 'pg_decu_rain_clouds'
  | 'pg_decu_heavy_sigh'
  | 'pg_decu_drop_basket'
  | 'pg_decu_druidess_listens'
  | 'pg_decu_words_disappointed'
  | 'pg_decu_lantern_idea'
  | 'pg_decu_blanket_fort'
  | 'pg_decu_share_cakes'
  | 'pg_decu_rain_passes'
  | 'pg_fier_river_gap'
  | 'pg_fier_heavy_planks'
  | 'pg_fier_measure_try'
  | 'pg_fier_wobble_retry'
  | 'pg_fier_steady_bridge'
  | 'pg_fier_stand_tall'
  | 'pg_fier_cheer_friends'
  | 'pg_fier_help_cross'
  | 'pg_fier_proud_heart'
  | 'pg_fier_village_salute'
  | 'pg_calme_busy_square'
  | 'pg_calme_walk_river'
  | 'pg_calme_sit_moss'
  | 'pg_calme_slow_breath'
  | 'pg_calme_watch_clouds'
  | 'pg_calme_listen_birds'
  | 'pg_calme_water_ripples'
  | 'pg_calme_puppy_naps'
  | 'pg_calme_soft_smile'
  | 'pg_calme_peace_inside'
  | 'pg_tendresse_chilly_wind'
  | 'pg_tendresse_puppy_yawn'
  | 'pg_tendresse_gentle_pet'
  | 'pg_tendresse_bard_cold'
  | 'pg_tendresse_bring_scarf'
  | 'pg_tendresse_warm_tea'
  | 'pg_tendresse_druidess_smile'
  | 'pg_tendresse_group_hug'
  | 'pg_tendresse_warm_hearts'
  | 'pg_tendresse_sweet_evening'
  | 'pg_emerveille_after_rain'
  | 'pg_emerveille_rainbow_sky'
  | 'pg_emerveille_ladybug_leaf'
  | 'pg_emerveille_dew_sparkle'
  | 'pg_emerveille_dusk_glow'
  | 'pg_emerveille_firefly_dance'
  | 'pg_emerveille_friends_gaze'
  | 'pg_emerveille_count_lights'
  | 'pg_emerveille_starry_sky'
  | 'pg_emerveille_curious_eyes'
  | 'pg_reconnaissant_busy_day'
  | 'pg_reconnaissant_warm_bread'
  | 'pg_reconnaissant_bard_music'
  | 'pg_reconnaissant_puppy_fetch'
  | 'pg_reconnaissant_druidess_cup'
  | 'pg_reconnaissant_gather_pebbles'
  | 'pg_reconnaissant_paint_hearts'
  | 'pg_reconnaissant_gift_pebbles'
  | 'pg_reconnaissant_say_merci'
  | 'pg_reconnaissant_circle_thanks';

export type SpaceBookId =
  | 'espace-emotions'
  | 'espace-mots'
  | 'espace-robot-empathie'
  | 'espace-differences'
  | 'espace-vrai-ami'
  | 'espace-dire-non'
  | 'espace-demander-aide'
  | 'espace-inclure'
  | 'espace-gentillesse'
  | 'espace-regles';

export type SpaceSceneKey =
  | `sp_emotions_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_mots_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_robot_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_diff_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_ami_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_non_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_aide_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_inclure_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_gentil_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`
  | `sp_regles_${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13}`;

export type SceneKey =
  | TrainSceneKey
  | TickleSceneKey
  | SamiSceneKey
  | LouSceneKey
  | MilaHandsSceneKey
  | ForestSceneKey
  | HedgehogSceneKey
  | SlideBridgeSceneKey
  | RabbitSecretSceneKey
  | TalkingStickSceneKey
  | CastleRepairSceneKey
  | PetitWarriorSceneKey
  | SpaceSceneKey;

export interface StoryPageData {
  id: number;
  title: string;
  paragraphs: string[];
  dialogue?: string;
  touchCue: string;
  sceneKey: SceneKey;
  accentColor: string;
}

export interface BookMeta {
  id: BookId;
  section: AgeSection;
  title: string;
  subtitle: string;
  theme: string;
  ageRange: string;
  accentColor: string;
  pages: StoryPageData[];
  gamesLabel: string;
}
