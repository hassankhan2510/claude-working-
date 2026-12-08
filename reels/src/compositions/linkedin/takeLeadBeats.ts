// Beat frames (30 fps) for "Take the Lead" by Kevin MacLeod, starting at the
// beat at 173.221 s of the track (music trimmed to start there). Detected with
// librosa beat tracking. Index 8 is where the bass drops in; FINAL_HIT is the
// track's last chord, and the music has died away by END_FRAME.
export const MUSIC_START_SEC = 173.221;
export const BEATS: number[] = [0, 13, 26, 38, 52, 65, 77, 90, 102, 116, 128, 141, 154, 167, 180, 192, 205, 218, 231, 244, 257, 270, 283, 295, 308, 321, 334, 347, 359, 373, 385, 398, 411, 424, 437, 450, 463, 475, 488, 502, 514, 526, 539, 552, 565, 578, 591, 604, 616, 630, 642, 655, 668, 681, 694, 707, 720, 732, 745, 758, 771, 784, 797, 809, 823, 835, 848, 861, 874, 887, 899, 913, 926, 938, 951, 964, 977, 990, 1002, 1016, 1028, 1041, 1054, 1066, 1080, 1092, 1105, 1118, 1131, 1144, 1157, 1170, 1183, 1195, 1208, 1221, 1234, 1247, 1259, 1273, 1285, 1298, 1311, 1324, 1337, 1349, 1363];
export const FINAL_HIT = 1388;
export const END_FRAME = 1439;
