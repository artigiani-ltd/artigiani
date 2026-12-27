# Local search and performance checks

Lighthouse 13.8.0 ran against a production Next.js server on localhost with indexing enabled, one navigation per device and URL. Both runs used the same Chromium installation, Lighthouse mobile and desktop simulated throttling presets and a 1.2 second quiet window. New pages have no baseline. A single local run cannot establish a performance trend or predict Google rankings. Check field Core Web Vitals including INP separately after launch.

Each cell gives **SEO score / performance score / LCP in seconds / total blocking time in ms / CLS / transfer in KiB**.

| Page                           | Mobile before                       | Mobile after                        | Desktop before                     | Desktop after                      |
| ------------------------------ | ----------------------------------- | ----------------------------------- | ---------------------------------- | ---------------------------------- |
| `/`                            | 100 / 100 / 1.73 / 17 / 0.000 / 713 | 100 / 100 / 1.73 / 13 / 0.000 / 731 | 100 / 100 / 0.43 / 0 / 0.000 / 862 | 100 / 100 / 0.43 / 0 / 0.000 / 865 |
| `/it`                          | —                                   | 100 / 100 / 1.73 / 13 / 0.000 / 731 | —                                  | 100 / 100 / 0.42 / 0 / 0.000 / 865 |
| `/about`                       | 100 / 99 / 1.81 / 24 / 0.000 / 796  | 100 / 99 / 1.80 / 13 / 0.001 / 801  | 100 / 100 / 0.55 / 0 / 0.000 / 927 | 100 / 100 / 0.56 / 0 / 0.001 / 922 |
| `/it/chi-siamo`                | —                                   | 100 / 99 / 1.81 / 16 / 0.001 / 800  | —                                  | 100 / 100 / 0.56 / 0 / 0.001 / 922 |
| `/products`                    | 100 / 100 / 1.06 / 16 / 0.000 / 821 | 100 / 100 / 1.05 / 19 / 0.000 / 812 | 100 / 99 / 0.83 / 0 / 0.000 / 879  | 100 / 99 / 0.84 / 0 / 0.000 / 885  |
| `/it/collezione`               | —                                   | 100 / 100 / 1.05 / 26 / 0.000 / 812 | —                                  | 100 / 99 / 0.84 / 0 / 0.000 / 885  |
| `/contact`                     | 100 / 100 / 1.51 / 11 / 0.000 / 391 | 100 / 100 / 1.50 / 11 / 0.000 / 393 | 100 / 100 / 0.35 / 0 / 0.000 / 442 | 100 / 100 / 0.35 / 0 / 0.000 / 434 |
| `/it/contatti`                 | —                                   | 100 / 100 / 1.50 / 14 / 0.000 / 393 | —                                  | 100 / 100 / 0.35 / 0 / 0.000 / 433 |
| `/products/flower`             | —                                   | 100 / 100 / 1.51 / 12 / 0.000 / 641 | —                                  | 100 / 100 / 0.39 / 0 / 0.000 / 689 |
| `/it/collezione/flower`        | —                                   | 100 / 100 / 1.66 / 16 / 0.000 / 641 | —                                  | 100 / 100 / 0.39 / 0 / 0.000 / 689 |
| `/products/wave`               | —                                   | 100 / 100 / 1.81 / 15 / 0.000 / 705 | —                                  | 100 / 100 / 0.39 / 0 / 0.000 / 876 |
| `/it/collezione/wave`          | —                                   | 100 / 100 / 1.81 / 14 / 0.000 / 705 | —                                  | 100 / 100 / 0.39 / 0 / 0.000 / 876 |
| `/products/wave-cluster`       | —                                   | 100 / 100 / 1.36 / 27 / 0.000 / 689 | —                                  | 100 / 100 / 0.36 / 0 / 0.000 / 678 |
| `/it/collezione/wave-cluster`  | —                                   | 100 / 100 / 1.51 / 12 / 0.000 / 689 | —                                  | 100 / 100 / 0.37 / 0 / 0.000 / 677 |
| `/products/rain-drops`         | —                                   | 100 / 100 / 1.66 / 10 / 0.000 / 560 | —                                  | 100 / 100 / 0.35 / 0 / 0.000 / 560 |
| `/it/collezione/rain-drops`    | —                                   | 100 / 100 / 1.50 / 11 / 0.000 / 560 | —                                  | 100 / 100 / 0.34 / 0 / 0.000 / 559 |
| `/designs/living-room`         | 100 / 100 / 1.66 / 14 / 0.000 / 513 | 100 / 100 / 1.65 / 18 / 0.000 / 514 | 100 / 100 / 0.57 / 0 / 0.000 / 663 | 100 / 100 / 0.56 / 0 / 0.000 / 649 |
| `/it/progetti/soggiorno`       | —                                   | 100 / 100 / 1.66 / 16 / 0.000 / 514 | —                                  | 100 / 100 / 0.56 / 0 / 0.000 / 648 |
| `/designs/master-bedroom`      | 100 / 100 / 1.58 / 16 / 0.000 / 488 | 100 / 100 / 1.58 / 20 / 0.000 / 490 | 100 / 100 / 0.58 / 0 / 0.000 / 651 | 100 / 100 / 0.58 / 0 / 0.000 / 677 |
| `/it/progetti/camera-da-letto` | —                                   | 100 / 100 / 1.58 / 10 / 0.000 / 489 | —                                  | 100 / 100 / 0.58 / 0 / 0.000 / 677 |
| `/designs/hotel-reception`     | 100 / 100 / 1.73 / 19 / 0.000 / 489 | 100 / 100 / 1.73 / 14 / 0.000 / 490 | 100 / 100 / 0.53 / 0 / 0.000 / 592 | 100 / 100 / 0.52 / 0 / 0.000 / 623 |
| `/it/progetti/reception-hotel` | —                                   | 100 / 100 / 1.73 / 13 / 0.000 / 490 | —                                  | 100 / 100 / 0.52 / 0 / 0.000 / 622 |
