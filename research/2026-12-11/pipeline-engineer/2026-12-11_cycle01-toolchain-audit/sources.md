# sources.md — 2026-12-11_cycle01-toolchain-audit

Ngày truy cập mọi nguồn: **2026-12-11** (03:20–04:05 GMT+7). Công cụ: web_search (parallel-free), web_fetch, browser (profile openclaw), yt-dlp.
Quy ước mức: nguồn chỉ thấy trong kết quả search, chưa mở = **L0 (manh mối)**. Đã mở và đọc = L1. Lab tự chạy thử = L3 (cho riêng phép thử đó). Docs OpenClaw cho phần E: xem `notes/chrome-extension-acl.md` (4 file docs nội bộ, L1).

## A. Nguồn đã mở / đã dùng làm bằng chứng
| # | URL | Chủ thể | Loại | Ngày đăng | Lấy được gì | Mức |
|---|---|---|---|---|---|---|
| V1 | https://www.youtube.com/terms | YouTube | Chính thức | n/a | Điều khoản: cấm download trừ khi dịch vụ cho phép / có phép | L1 (đã fetch) |
| V2 | https://github.com/yt-dlp/yt-dlp/wiki/EJS | yt-dlp project | GitHub wiki | n/a | JS runtime: Deno mặc định, Node bật bằng --js-runtimes node | L1 (đã fetch) |
| V3 | https://www.gyan.dev/ffmpeg/builds | Gyan Doshi | Trang build ffmpeg Windows | cập nhật 2026-12-10 | essentials vs full; GPLv3; winget/choco/scoop | L1 (đã fetch) |
| V4 | https://github.com/jdepoix/youtube-transcript-api | jdepoix | GitHub | n/a | Thư viện Python lấy transcript, MIT, pip install | L1 (đã fetch) |
| V5 | https://www.scenedetect.com/cli | PySceneDetect | Docs chính thức | n/a | detect-adaptive mặc định; split-video; save-images | L1 (đã fetch) |
| V6 | https://github.com/WyattBlue/auto-editor | WyattBlue | GitHub | n/a | Cắt silence tự động; --margin 0.2s mặc định | L1 (đã fetch) |
| V7 | https://github.com/remotion-dev/remotion/blob/main/packages/compositor/ffmpeg/README.md | Remotion | GitHub | n/a | README build ffmpeg của Remotion | L1 (đã fetch) |
| V8 | https://www.schoolofmotion.com/blog/kinetic-typography-after-effects-part-1 | School of Motion (Joey Korenman) | Blog | 2018-01-05 | Tutorial đọc được bằng web_fetch | L1 |
| V9 | https://www.youtube.com/watch?v=TjxIdXJBVAA | School of Motion | YouTube | 2017-06-28 | Video test lấy phụ đề (en người làm, 4264 s) | L3 |
| V10 | https://www.youtube.com/watch?v=LBMYPRB6Gy0 | School of Motion | YouTube | 2017-06-28 | Video test phụ đề auto en-orig | L3 |
| V11 | https://www.instagram.com/schoolofmotion/reel/DgIO3HLDLCd/ | School of Motion | Instagram | 2026-11-24 (yt-dlp) | Browser đọc caption + bình luận; yt-dlp đọc metadata | L3 |
| V12 | https://www.tiktok.com/@scout2015/video/6718335390845095173 | scout2015 | TikTok | 2019-07-27 | oEmbed TikTok + yt-dlp metadata (10 s) | L3 |
| V13 | https://vimeo.com/76979871 | Vimeo | Vimeo | n/a | Trang video bị chặn; oEmbed đọc được | L3 |
| V14 | https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html | Adobe | HelpX | 2026-07-02 | Đọc được bằng web_fetch | L1 |

## B. Nguồn KHÔNG truy cập được (ghi lại, không vượt)
| URL | Lỗi | Ghi chú |
|---|---|---|
| youtube.com/watch?v=… (web_fetch) | extraction returned no content | Dùng oEmbed / yt-dlp |
| youtube.com/api/timedtext?v=…&lang=en | rỗng | |
| instagram.com/<user>/ (web_fetch) | chỉ "Instagram" | Dùng browser |
| tiktok.com/@adobe | "Please wait..." | Dùng oEmbed |
| vimeo.com/76979871 | "Verify to continue" (chống bot) | Không vượt |
| videohive.net/category/after-effects-project-files/titles | 403 | |
| www.reddit.com/… (html + .json) | getaddrinfo EAI_FAIL | DNS không phân giải trên máy lab |
| old.reddit.com/r/editors/top/?t=month | chuyển tới login | |
| facebook.com/AdobeAfterEffects | 400 | |
| behance.net/search/projects?search=… | 403 | |
| motionarray.com/browse/after-effects-templates/ | 403 | |
| tech.ebu.ch/publications/tech3341 | 403 | Trùng SOUND LAB |
| pinterest.com/search/pins/?q=… ; threads.net/@adobe | rỗng | |
| github.com/yt-dlp/yt-dlp README ; ffmpeg.org/ffmpeg-filters.html | bị cắt ở 750 KB, mất phần cần | Thay bằng `yt-dlp --help`, `ffmpeg -filters` |
| r.jina.ai/<url> | dịch vụ đọc hộ bên thứ ba | **Loại** (đi vòng chặn, gửi URL cho bên thứ ba) |

## C. Manh mối từ web_search (L0, chưa mở)
### Batch 1 (10 truy vấn song song, 1,85 s; ghi lại top hiển thị)
| Chủ đề | URL | Ngày (search) |
|---|---|---|
| yt-dlp transcript | https://techearl.com/download-youtube-transcript | 2026-06-02 |
| yt-dlp transcript | https://dev.to/rapidshortsai_012681b0e02/yt-dlp-subtitles-the-commands-that-work-and-3-traps-that-cost-me-an-afternoon-18m6 | 2026-11-04 |
| yt-dlp transcript | https://iamtypist.dev/blog/download-youtube-subtitles | 2026-11-24 |
| ebur128 | https://ffmpeg.org/ffmpeg-filters.html |  |
| ebur128 | https://nico-lab.net/ebur128_with_ffmpeg | 2014-12-27 |
| ebur128 | https://practicaldev-herokuapp-com.freetls.fastly.net/clipa_video_3b8a53fbe7c4f/a-one-minute-loudness-check-for-short-video-clips-with-ffmpeg-4pl3 | 2026-12-02 |
| SOM kinetic type | https://schoolofmotion.com/blog/kinetic-typography-after-effects-part-2 | 2018-01-05 |
| SOM kinetic type | https://schoolofmotion.com/blog/kinetic-typography-after-effects-part-3 | 2018-01-05 |
| r/editors | https://www.reddit.com/r/editors/comments/bd3jrf/what_is_the_best_way_to_organize_footage |  |
| r/editors | https://www.reddit.com/r/editors/comments/1mkqngx/logging_massive_archival_projects | 2025-08-08 |
| r/editors | https://www.reddit.com/r/editors/comments/dwgn7i/folder_structure_and_naming_conventions |  |
| Premiere ExtendScript | https://ppro-scripting.docsforadobe.dev/introduction/how-to-execute-scripts/ | 2025-01-25 |
| Premiere ExtendScript | https://ppro-scripting.docsforadobe.dev/introduction/extendscript-overview | 2025-01-25 |
| Premiere ExtendScript | https://github.com/hdelgadin/PREMIERE-PRO-CEP-TUTORIAL | 2023-09-11 |
| Resolve API | https://gist.github.com/mhadifilms/094c933d4f5c6288c5c070bb8cc7c172 | 2026-05-08 |
| Resolve API | https://wiki.dvresolve.com/developer-docs/scripting-api |  |
| Resolve API | https://wildlion.media/davinci-resolve-scripting-api-21-0-4 | 2026-08-07 |
| faster-whisper | https://github.com/SYSTRAN/faster-whisper |  |
| faster-whisper | https://eurokommerz.at/blog/faster-whisper-whisperx-whisper-cpp-compared/ | 2026-11-02 |
| faster-whisper | https://dingbat.tistory.com/54 | 2026-06-27 |
| OTIO | https://github.com/OpenTimelineIO/otio-fcpx-xml-adapter | 2023-01-18 |
| OTIO | https://opentimelineio.readthedocs.io/en/latest/tutorials/adapters.html |  |
| CapCut VN | https://gitiho.com/blog/cach-chen-chu-vao-video-capcut.html | 2023-07-27 |
| CapCut VN | https://tripi.vn/blog/vi/doi-song/huong-dan-tao-video-tren-capcut-voi-chu-chay-theo-nhac-phu-hop-cho-tiktok-tripi | 2025-07-10 |
| LUT free | https://clipabay.com/free-luts | 2026-11-26 |
| LUT free | https://github.com/cyberhirsch/LUTr/blob/main/OPEN_SOURCE_LUT_COLLECTIONS.md |  |
| AE text preset VN | https://designerviet.com/threads/15-text-animation-tao-hieu-ung-chu-mien-phi-danh-cho-after-effects.17777/ | 2024-05-07 |
| AE text preset | https://misterhorse.com/products/text-presets/42 |  |

### Batch 2 (24 truy vấn song song, 4,1 s, count=8)

**Truy vấn:** `yt-dlp YouTube PO token subtitles 429 too many requests 2026`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/yt-dlp/yt-dlp/wiki/PO-Token-Guide | PO Token Guide ? yt-dlp/yt-dlp Wiki ? GitHub |  |
| https://github.com/yt-dlp/yt-dlp/issues/13770 | HTTP Error 429: Too Many Requests when downloading subtitles from YouTube ? Issue #13770 ? | 2025-07-19 |
| https://github.com/yt-dlp/yt-dlp/issues/13831 | [YouTube] Unable to download video subtitles: HTTP Error 429: Too Many Requests ? Issue #1 | 2025-07-24 |
| https://github.com/yt-dlp/yt-dlp/blob/master/yt_dlp/extractor/youtube/_base.py | yt-dlp/yt_dlp/extractor/youtube/_base.py at master - GitHub |  |
| https://ytdlp.org/guides/yt-dlp-rate-limit-avoid-blocks | Rate-limit yt-dlp to avoid 429s and bot checks / ytdlp.org |  |
| https://github.com/yt-dlp/yt-dlp/issues/13831?timeline_page=1 | [YouTube] Unable to download video subtitles: HTTP Error 429: Too Many Requests ? Issue #1 | 2025-07-24 |
| https://ytdlnis.org/docs/guides/youtube | YouTube / Guides |  |
| https://matoken.org/blog/2026/02/20/yt-dlp_subtitle_429error | yt-dlp?YouTube?????????????????(HTTP Error 429: Too Many Requests) - matoken's blog | 2026-02-20 |

**Truy vấn:** `yt-dlp sleep-subtitles option rate limit`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://ytapi.dev/blog/yt-dlp-http-429-downloading-subtitles | yt-dlp: Unable to Download Subtitles, HTTP Error 429 / YTAPI | 2026-09-27 |
| https://ytdlp.org/guides/yt-dlp-rate-limit-avoid-blocks | Rate-limit yt-dlp to avoid 429s and bot checks / ytdlp.org |  |
| https://getyoutubetext.com/blog/how-to-fix-yt-dlp-subtitles-too-many-requests | How to Fix yt-dlp Subtitles HTTP Error 429 Too Many Requests | 2026-11-23 |
| https://www.bigiron.cc/guides/yt-dlp-throttling-survival-rate-limits-429s-and-ip-blocks | yt-dlp Throttling Survival: Rate Limits, 429s, and IP Blocks - Big Iron | 2026-10-25 |
| https://zenn.dev/camomile_cafe/articles/c796badb9eb06c | yt-dlp?429???????????sleep?????????????????????????????? | 2026-09-09 |
| https://github.com/yt-dlp/yt-dlp/blob/2026.10.26/README.md | yt-dlp/README.md at 2026.10.26 ? yt-dlp/yt-dlp ? GitHub | 2026-10-26 |
| https://github.com/yt-dlp/yt-dlp/blob/master/yt_dlp/options.py | yt-dlp/yt_dlp/options.py at master ? yt-dlp/yt-dlp ? GitHub |  |
| https://flashdata.dev/docs/guides/yt-dlp-429-too-many-requests | Fix yt-dlp 429 Too Many Requests / FlashData |  |

**Truy vấn:** `YouTube Terms of Service download restrictions`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://www.youtube.com/terms | Terms of Service |  |
| https://www.engadget.com/2249521/how-to-legally-download-youtube-videos | How To Legally Download YouTube Videos | 2026-09-07 |
| https://uwaterloo.ca/copyright-at-waterloo/catalogs/frequently-asked-questions/27-my-course-i-link-youtube-videos-some-students-are-not | 27. In my course, I link to YouTube videos but some students are not able to access them.  |  |
| https://magnuron.com/is-it-legal-to-download-youtube-videos | Is It Legal to Download YouTube Videos? 5 Legal Ways |  |
| https://fone.tips/is-it-legal-to-download-youtube-videos/ | Is It Legal to Download YouTube Videos? A 2026 Legal Guide | 2019-08-22 |
| https://www.youtube.com/static?gl=GB&template=terms | Terms of Service |  |
| https://www.youtube.com/t/terms | Terms of Service |  |
| https://legalclarity.org/is-downloading-youtube-videos-illegal | Is Downloading YouTube Videos Illegal? Laws & Risks - LegalClarity | 2026-08-09 |

**Truy vấn:** `youtube-transcript-api python library`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/jdepoix/youtube-transcript-api?tab=readme-ov-file | GitHub - jdepoix/youtube-transcript-api: This is a python API which allows you to get the  | 2018-04-20 |
| https://glasser.ai/blog/youtube-transcript-api-python | How to Get YouTube Transcripts with Python - Glasser | 2026-10-08 |
| https://skipthewatch.com/blog/youtube-transcript-api-python | YouTube Transcript API Python: Production Patterns for 2026 / SkipTheWatch | 2026-05-13 |
| https://transcriptapi.com/docs/getting-started/python | YouTube Transcript API in Python / TranscriptAPI.com |  |
| https://transcriptfetch.com/blog/fetch-youtube-transcripts-python | How to Fetch YouTube Transcripts in Python - TranscriptFetch | 2026-06-21 |
| https://transcriptapi.com/blog/youtube-transcript-api-for-python-quick-start-tutorial | YouTube Transcript API for Python: quick-start tutorial / TranscriptAPI | 2026-03-20 |
| https://tubealfred.com/blog/youtube-transcript-api-python/ | How to Use youtube-transcript-api in Python (With Examples) - TubeAlfred's Blog | 2026-06-20 |
| https://anon-dsc.com/youtube-transcript-api-subtitles/ | youtube-transcript-api?????????????????/Python?????????? | 2025-09-28 |

**Truy vấn:** `Instagram public profile scraping terms of use`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://instagramscraperapi.com/blog/instagram-terms-of-service-scraping | Instagram Terms of Service on Scraping (2026 Guide) | 2026-06-16 |
| https://unknownproxies.com/blog/guides/instagram-scraping-tool | Instagram Scraping Tool: Terms, APIs, and How to Choose | 2026-08-03 |
| https://www.itechguides.com/instagram-scraper-how-to-collect-instagram-data-in-2026 | Instagram Scraper in 2026: API Options, Instaloader Commands and Limits | 2026-08-09 |
| https://help.instagram.com/740480200552298/ | Why your account has been restricted for data scraping and what can you do / Instagram Hel |  |
| https://rottenwifi.com/instagram-scraper-how-to-scrape-data-from-instagram-in-2026 | Instagram Scraping in 2026: Official API Limits and Instaloader | 2026-08-09 |
| https://www.instagram.com/legal/terms | Terms of Use / Instagram Help Center |  |
| https://imisofts.com/blog/instagram-api-pricing | Instagram API Pricing: No Listed Fee, Business and Creator Only | 2026-10-16 |
| https://truescrape.com/blog/instagram-api-public-data | Does Instagram Have a Public API? What the Official Endpoints Actually Return ? TrueScrape | 2026-09-12 |

**Truy vấn:** `PySceneDetect detect-adaptive cut detection tutorial`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://docs.pixeltable.com/howto/cookbooks/video/video-scene-detection | Detect scene changes in videos |  |
| https://www.scenedetect.com/cli | Command-Line - PySceneDetect |  |
| https://www.scenedetect.com/docs/latest/cli | scenedetect ?? Command - PySceneDetect 0.7.1 documentation |  |
| https://www.scenedetect.com/docs/latest/cli.html | scenedetect Command - PySceneDetect 0.7.3 documentation |  |
| https://www.scenedetect.com/docs/cli.html | scenedetect ?? Command - PySceneDetect 0.6.2 documentation |  |
| https://www.scenedetect.com/docs/latest/examples.html | Examples - PySceneDetect 0.7.3 documentation |  |
| https://www.scenedetect.com/api | Python API - PySceneDetect |  |
| https://agentbus.sh/posts/how-to-build-a-video-shot-boundary-detection-pipeline-with-pyscenedetect | How to Build a Video Shot Boundary Detection Pipeline with PySceneDetect / agentbus - AI G | 2026-02-15 |

**Truy vấn:** `ffmpeg scdet scene change detection filter`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://nico-lab.net/scdet_with_ffmpeg | ??????????????scdet / ???? | 2020-05-22 |
| https://ffmpeg.org/ffmpeg-filters.html?drawtext-1 | FFmpeg Filters Documentation |  |
| https://ffmpeg.org/ffmpeg-filters.html?from=20423&from_column=20423 | FFmpeg Filters Documentation |  |
| https://ffmpeg-cookbook.com/en/articles/scene-detect | FFmpeg Scene Detection - Find Cuts Automatically | 2026-04-08 |
| https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/vf_scdet.c | FFmpeg/libavfilter/vf_scdet.c at master - GitHub |  |
| http://www.ffmpeg.org/doxygen/trunk/vf__scdet_8c_source.html | FFmpeg: libavfilter/vf_scdet.c Source File |  |
| https://leidenuniversitylibrary.github.io/MIDA-scene-detection/scene-detect | Scene detection - MIDA Video Pre-analysis Tools |  |
| https://salivity.github.io/ffmpeg/article/how-to-use-f-fmpeg-scdet-filter-for-scene-detection | How to Use FFmpeg scdet Filter for Scene Detection - ffmpeg |  |

**Truy vấn:** `ffmpeg tile filter contact sheet thumbnails`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://techearl.com/ffmpeg-contact-sheet-preview | Make a Video Contact Sheet (Thumbnail Grid) with ffmpeg | 2026-06-02 |
| https://salivity.github.io/ffmpeg/article/how-to-use-f-fmpeg-tile-filter-to-create-grid-collages | How to Use FFmpeg Tile Filter to Create Grid Collages - ffmpeg |  |
| https://dev.to/clipa_video_3b8a53fbe7c4f/make-a-contact-sheet-of-a-short-video-clip-with-one-ffmpeg-command-2lm5 | Make a contact sheet of a short video clip with one FFmpeg command - DEV Community | 2026-11-27 |
| https://ffmpeguru.com/generate-a-thumbnail-contact-sheet/ | Generate a thumbnail contact sheet | 2026-10-07 |
| https://techearl.com/ffmpeg-video-thumbnail | Extract a Thumbnail or Frame From a Video with ffmpeg | 2026-06-02 |
| https://ffmpeg.org/ffmpeg-filters.html?source=post_page--------------------------- | FFmpeg Filters Documentation |  |
| https://salivity.github.io/ffmpeg/article/how-to-use-f-fmpeg-tile-filter-for-video-grids | How to Use FFmpeg Tile Filter for Video Grids - ffmpeg |  |
| https://sequencepro.app/blog/ffmpeg-contact-sheet-command-mac | FFmpeg Contact Sheet Command on Mac / Sequence Pro | 2026-06-02 |

**Truy vấn:** `stable-ts word level timestamps whisper`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/jianfch/stable-ts | GitHub - jianfch/stable-ts: Transcription, forced alignment, and audio indexing with OpenA | 2022-09-29 |
| https://pypi.org/project/stable-ts | stable-ts ? PyPI | 2025-08-16 |
| https://book.st-hakky.com/en/data-science/whisper-words-timestamp | Obtaining Word-Level Timestamps with Whisper / Hakky Handbook | 2026-08-26 |
| https://book.st-hakky.com/data-science/whisper-words-timestamp | Whisper???????timestamp??? / Hakky Handbook | 2026-08-26 |
| https://github.com/jianfch/stable-ts/blob/main/stable_whisper/whisper_word_level/original_whisper.py | jianfch/stable-ts/stable_whisper/whisper_word_level/original_whisper.py |  |
| https://arxiv.org/html/2609.32396v2 | FA-BENCH: A BENCHMARK FOR PHONE- AND WORD-LEVEL TIMESTAMP ACCURACYIN FORCED ALIGNMENT AND  |  |
| https://github.com/Ratchaphon1412/stable-ts-transcription | GitHub - Ratchaphon1412/stable-ts-transcription: Transcription, forced alignment, and audi | 2024-08-20 |
| https://deepwiki.com/jianfch/stable-ts/2-core-concepts-and-data-structures | Core Concepts and Data Structures / jianfch/stable-ts / DeepWiki | 2026-01-26 |

**Truy vấn:** `PhoWhisper Vietnamese speech recognition vinai`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/VinAIResearch/PhoWhisper | GitHub - VinAIResearch/PhoWhisper: PhoWhisper: Automatic Speech Recognition for Vietnamese | 2024-02-21 |
| https://huggingface.co/vinai/PhoWhisper-base?library=transformers | vinai/PhoWhisper-base ? Hugging Face |  |
| https://huggingface.co/vinai/PhoWhisper-large | vinai/PhoWhisper-large ? Hugging Face |  |
| https://huggingface.co/vinai/PhoWhisper-small | vinai/PhoWhisper-small ? Hugging Face |  |
| https://huggingface.co/vinai/PhoWhisper-medium | vinai/PhoWhisper-medium ? Hugging Face |  |
| https://huggingface.co/vinai | vinai (VinAI Research) |  |
| https://huggingface.co/vinai/PhoWhisper-tiny | vinai/PhoWhisper-tiny ? Hugging Face |  |
| https://arxiv.org/html/2406.02555 | PhoWhisper: Automatic Speech Recognition for Vietnamese | 2024-03-27 |

**Truy vấn:** `whisper large-v3-turbo vs large-v3 accuracy speed`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://blablascribe.ai/blog/whisper-large-v3-vs-turbo-vs-parakeet | Whisper Large v3 vs Turbo vs Parakeet: Benchmarks Compared | 2026-11-29 |
| https://suprflow.app/guides/whisper-large-v3-vs-turbo | Whisper large-v3 vs turbo (and v2): which one should you use? / SuprFlow | 2026-10-01 |
| https://amical.ai/blog/whisper-large-v3-turbo-vs-large-v3 | Whisper Large v3 Turbo vs Large v3: Which to Run / Amical | 2026-10-29 |
| https://mypcrig.com/blog/whisper-transcription-benchmark-2026 | Whisper / faster-whisper / WhisperX ????????????? 20... | 2026-05-16 |
| https://whispernotes.app/blog/introducing-whisper-large-v3-turbo | Whisper Large V3 Turbo vs V3: 5x Faster on Mac (Benchmark) / Whisper Notes | 2024-11-06 |
| https://ai-hardware-zukan.com/whisper-local-vram-speed/ | Whisper???????????????/large-v3?turbo???VRAM??????????? | 2026-07-06 |
| https://vocova.app/blog/ai-transcription-accuracy-benchmark-2026 | Whisper accuracy benchmark 2026: we tested large-v3, turbo, and small across 12 languages  | 2026-07-18 |
| https://www.runcrate.ai/benchmarks/whisper | Whisper large-v3 turbo: audio hours per dollar / Runcrate | 2026-10-28 |

**Truy vấn:** `EBU R128 s1 short-form loudness`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://tech.ebu.ch/docs/r/r128s1.pdf | r128s1.pdf - EBU | 2023-11-18 |
| https://tech.ebu.ch/publications/r128s1 | Loudness Parameters for short-form Content / EBU Technology & Innovation | 2020-08-18 |
| https://tech.ebu.ch/docs/tech/tech3343.pdf | [PDF] TECH 3343 - EBU Technology & Innovation | 2023-11-18 |
| https://tech.ebu.ch/docs/tech/tech3343v4_1.pdf | tech3343.pdf | 2023-11-18 |
| https://automatalabs.ca/blog/ebu-r128-s1-short-form-loudness-explained | EBU R 128 s1 Short-Form Loudness Explained - Automata Labs |  |
| https://elephantaudio.pk/reference/ebu-r128-s1 | EBU R 128 s1 Explained: -18 LUFS Short-Term Limit for Ads | 2026-09-19 |
| https://tech.ebu.ch/files/live/sites/tech/files/shared/r/r128s1v2_0.pdf | EBU - TECH 33xx | 2016-01-26 |
| https://www.rtw.com/blog/rtw-knowledge-base-1/worldwide-loudness-delivery-standards-4 | Worldwide Loudness Delivery Standards - RTW Audio | 2024-10-24 |

**Truy vấn:** `EBU Tech 3341 loudness meter compliance test signals`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://tech.ebu.ch/docs/tech/tech3341.pdf | tech3341.pdf | 2023-11-18 |
| https://tech.ebu.ch/publications/tech3341 | 'EBU Mode' metering to supplement EBU R 128 loudness normalisation / EBU Technology & Inno | 2023-11-21 |
| https://tech.ebu.ch/publications/ebu_loudness_test_set | Loudness test set / EBU Technology & Innovation | 2016-03-30 |
| https://tech.ebu.ch/loudness | Loudness / EBU Technology & Innovation | 2022-01-19 |
| https://tech.ebu.ch/docs/tech/tech3341v2_0.pdf | 'EBU Mode' metering to supplement loudness normalisation in ... | 2011-08-22 |
| https://elephantaudio.pk/reference/ebu-tech-3341 | EBU Tech 3341 Explained: EBU Mode, Meter Windows, Gating | 2026-09-30 |
| https://github.com/Open-Cosmic-Software/nyxmix/blob/main/docs/conformance.md | nyxmix/docs/conformance.md at main ? Open-Cosmic-Software/nyxmix ? GitHub |  |
| https://tech.ebu.ch/docs/tech/tech3342.pdf | tech3342.pdf | 2023-11-18 |

**Truy vấn:** `ffmpeg loudnorm two pass linear true`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://ffmpeg-cookbook.com/en/articles/loudness-normalization | Loudness Normalization - EBU R128 with the loudnorm Filter | 2026-04-08 |
| https://ffmpeg.org/ffmpeg-filters.html | FFmpeg https://ffmpeg.org FFmpeg Filters Documentation |  |
| http://k.ylo.ph/2016/04/04/loudnorm.html | loudnorm | 2016-04-04 |
| https://nico-lab.net/loudnorm_with_ffmpeg | ????????????????? loudnorm / ???? | 2020-01-25 |
| https://www.nexivo.org.in/posts/ffmpeg-loudnorm-two-pass-14-lufs | Two-Pass Loudness Normalisation With FFmpeg loudnorm / Nexivo | 2026-11-27 |
| https://blog.naver.com/PostView.naver?blogId=worldium&directAccess=false&logNo=224456395635&noTrackingCode=true&redirect=Dlog&widgetTypeCall=true | ffmpeg loudnorm 2?? : ??? ??? | 2026-11-01 |
| https://dev.to/masonwritescode/two-pass-loudness-normalization-with-ffmpeg-loudnorm-the-right-way-1nm3 | Two-pass loudness normalization with FFmpeg loudnorm (the right way) - DEV Community | 2026-06-03 |
| https://dev.to/aivideogt/ffmpeg-loudnorm-to-14-lufs-the-96-khz-surprise-and-why-lineartrue-gets-ignored-49hc | FFmpeg loudnorm to -14 LUFS: the 96 kHz surprise and why linear=true gets ignored - DEV Co | 2026-12-09 |

**Truy vấn:** `Topaz Video AI bundled ffmpeg command line`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://docs.topazlabs.com/video-ai/quick-start-guide/topaz-video-ai-faq | Topaz Video AI FAQ / Topaz Video |  |
| https://community.topazlabs.com/t/command-line-documented-options/64122 | Command Line - documented options? - General - Topaz Community | 2024-02-29 |
| https://community.topazlabs.com/t/topaz-video-ai-7-0-2/92594/124 | Topaz Video AI 7.0.2 - #124 by a-cli-user-3 - Releases - Topaz Community | 2025-06-20 |
| https://community.topazlabs.com/t/tip-batch-processing-when-using-the-same-ai-model-params/87578 | Tip: Batch processing when using the same AI model/params - General - Topaz Community | 2025-02-16 |
| https://community.topazlabs.com/t/up-to-date-models-list-for-cli-usage-and-documentation/79293 | Up to date models list for CLI usage and documentation - General - Topaz Community | 2024-10-09 |
| https://community.topazlabs.com/t/topaz-video-ai-7-0-2/92594?page=6 | Topaz Video AI 7.0.2 - Page 6 - Releases - Topaz Community | 2025-06-20 |
| https://community.topazlabs.com/t/topaz-video-ai-does-not-use-gpu-on-linux/69444 | Topaz Video AI does not use GPU on Linux - Bugs and Issues - Topaz Community | 2024-05-13 |
| https://community.topazlabs.com/t/topazs-ffmpeg-not-working-after-updating-to-version-3-1-8/41348 | Topaz's FFMPEG not working after updating to version 3.1.8 - Bugs and Issues - Topaz Commu | 2023-03-09 |

**Truy vấn:** `OpenClaw browser extension Windows native host`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/openclaw/openclaw/blob/v2026.11.10/docs/tools/chrome-extension.md | openclaw/docs/tools/chrome-extension.md at v2026.11.10 ? openclaw/openclaw ? GitHub | 2026-11-10 |
| https://docs.openclaw.ai/tools/chrome-extension | Chrome Extension - OpenClaw |  |
| https://github.com/openclaw/openclaw/blob/v2026.9.3/docs/tools/chrome-extension.md | openclaw/docs/tools/chrome-extension.md at v2026.9.3 ? openclaw/openclaw ? GitHub | 2026-09-03 |
| https://github.com/openclaw/openclaw/blob/main/extensions/browser/src/browser/extension-native-host.ts | openclaw/openclaw/extensions/browser/src/browser/extension-native-host.ts |  |
| https://docs.openclaw.ai/cli/browser?search=profile | Browser |  |
| https://infragentic.ai/resources/guides/openclaw-browser-relay-setup | OpenClaw Browser Relay: Chrome Extension Setup Guide | 2026-04-22 |
| https://docs2.openclaw.ai/tools/chrome-extension | Chrome Extension - OpenClaw |  |
| https://raw.githubusercontent.com/openclaw/openclaw/main/docs/tools/chrome-extension.md | https://raw.githubusercontent.com/openclaw/openclaw/main/docs/tools/chrome-extension.md |  |

**Truy vấn:** `auto-editor silence removal tool github`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/WyattBlue/auto-editor?tab=readme-ov-file | GitHub - WyattBlue/auto-editor: Effort free video editing! ? GitHub |  |
| https://github.com/fdllrs/batchEditor | GitHub - fdllrs/batchEditor: A graphical interface for auto-editor designed to automate si | 2025-08-28 |
| https://github.com/Cri-lab-code/TrimBin | GitHub - Cri-lab-code/TrimBin: Silence removal & rough-cut editor with a 35mm film-inspire | 2026-08-17 |
| https://auto-editor.com/ | Auto-Editor |  |
| https://github.com/serversathome-personal/autocut | GitHub - serversathome-personal/autocut: GUI tool for removing silence from OBS recordings |  |
| https://github.com/ashish-um/Silence-Remover-GUI | GitHub - ashish-um/Silence-Remover-GUI: "Silence Remover GUI" for Windows - A user-friendl | 2023-04-25 |
| https://pypi.org/project/auto-editor/ | auto-editor ? PyPI | 2026-12-07 |
| https://github.com/NilhanHub/quietcut | GitHub - NilhanHub/quietcut: Windows-first Electron video silence cutter with resilient me | 2026-07-15 |

**Truy vấn:** `Premiere Pro UXP scripting API 2026`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://developer.adobe.com/premiere-pro/uxp/ppro_reference | Premiere API-UXP for Adobe Premiere |  |
| https://developer.adobe.com/premiere-pro/uxp/resources/fundamentals/apis | Understanding UXP APIs - developer.adobe.com |  |
| https://developer.adobe.com/premiere-pro/uxp/ | The Premiere UXP API |  |
| https://developer.adobe.com/premiere-pro/uxp/resources/fundamentals/dom-apis/ | Premiere Pro DOM APIs |  |
| https://developer.adobe.com/uxp/guides/explanation/fundamentals/apis | Understanding UXP APIs |  |
| https://github.com/AdobeDocs/uxp-premiere-pro-samples | GitHub - AdobeDocs/uxp-premiere-pro-samples ? GitHub |  |
| https://developer.adobe.com/uxp/uxp-api/ | UXP API Reference | 2026-10-28 |
| https://forums.creativeclouddeveloper.com/t/premiere-26-3-api-updates/12009 | Premiere 26.3 API Updates - Premiere Pro - Adobe Creative Cloud Developer Forums | 2026-07-10 |

**Truy vấn:** `DaVinci Resolve 20 scripting timeline markers python`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://wiki.dvresolve.com/developer-docs/scripting-api | Scripting API / DaVinci Resolve Wiki |  |
| https://gist.github.com/X-Raym/2f2bf453fc481b9cca624d7ca0e19de8?permalink_comment_id=5584360 | readme - DaVinci Resolve Scripting API Doc v20.3 ? GitHub | 2026-07-24 |
| https://gist.github.com/keshav143420/81ed462289e03588067b9d5eadf88460 | DaVinci Resolve Studio - Python Scripting API Reference (v20.3). Comprehensive guide cover |  |
| https://github.com/mvarge/davinci-scripts/blob/main/RESOLVE_API_REFERENCE.md | davinci-scripts/RESOLVE_API_REFERENCE.md at main ? mvarge/davinci-scripts ? GitHub |  |
| https://wildlion.media/davinci-resolve-python-scripting-the-complete-guide-to-the-api | DaVinci Resolve Python Scripting Guide / Wild Lion Media | 2026-03-31 |
| https://davinciresolveclub.com/davinci-resolve-scripting-api/ | DaVinci Resolve Scripting API: Setup, Python, Lua, Free 21.1 | 2026-11-14 |
| https://python.polas.net/grab-still-at-markers-in-davinci-resolve | grab still at markers in Davinci Resolve - in love with python | 2024-06-02 |
| https://github.com/clicktronix/resolve-marker-cut | GitHub - clicktronix/resolve-marker-cut: DaVinci Resolve script that cuts timeline interva |  |

**Truy vấn:** `Remotion ffmpeg compositor bundled binary filters`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/remotion-dev/remotion/blob/main/packages/compositor/ffmpeg/README.md | remotion-dev/remotion/packages/compositor/ffmpeg/README.md |  |
| https://www.remotion.dev/docs/ffmpeg | Installing FFmpeg / Remotion / Make videos programmatically |  |
| https://www.remotion.dev/docs/options/binaries-directory | Binaries directory |  |
| https://github.com/remotion-dev/remotion/blob/main/packages/compositor/ffmpeg/wrapper/Cargo.toml | remotion-dev/remotion/packages/compositor/ffmpeg/wrapper/Cargo.toml |  |
| https://www.remotion.dev/docs/cli/ffmpeg | npx remotion ffmpeg |  |
| https://github.com/remotion-dev/remotion/blob/main/packages/compositor/ffmpeg/sys/Cargo.toml | remotion-dev/remotion/packages/compositor/ffmpeg/sys/Cargo.toml |  |
| https://github.com/remotion-dev/remotion/blob/main/packages/compositor/ffmpeg/assets.json | remotion-dev/remotion/packages/compositor/ffmpeg/assets.json |  |
| https://github.com/remotion-dev/remotion/blob/main/packages/compositor/ffmpeg/wrapper/README.md | remotion-dev/remotion/packages/compositor/ffmpeg/wrapper/README.md |  |

**Truy vấn:** `ImageMagick montage contact sheet command`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://havecamerawilltravel.com/workflow/imagemagick-contact-sheet/ | How to Create a Contact Sheet with ImageMagick | 2026-09-19 |
| https://www.simplified.guide/imagemagick/contact-sheet-create | How to create a contact sheet with ImageMagick |  |
| https://maketecheasier.com/create-montages-on-linux/ | Create Montages and Proof Sheets From the Command Line on Linux | 2014-03-20 |
| https://patdavid.net/2013/04/using-imagemagick-to-create-contact.html | Pat David: Using Imagemagick to Create Contact Sheets (Montage) | 2013-04-09 |
| https://www.jpkc.com/db/en/cheatsheets/images-media/montage | montage - Build Image Montages and Contact Sheets |  |
| https://pixelcraft.photo.blog/2022/03/25/making-a-digital-contact-sheet-with-imagemagick | Making a digital contact sheet with ImageMagick / Crafting Pixels | 2022-03-25 |
| https://johnzastrow.github.io/2015/08/07/photo-contact-sheet-from-command-line | Photo contact sheet from command line / GeoNotes | 2015-08-07 |
| https://www.arsouyes.org/articles/2021/2021-06-14_Miniatures_videos/index.en.html | Create a video contact sheet with Linux | 2021-06-14 |

**Truy vấn:** `Gyan ffmpeg builds windows full essentials`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://www.gyan.dev/ffmpeg/builds | Download ffmpeg builds - CODEX FFMPEG @ gyan.dev | 2026-11-16 |
| https://forgepc.co.uk/how-to/how-to-install-ffmpeg-windows | How to Install FFmpeg on Windows 11 (Winget or Zip) / Forge PC | 2026-11-28 |
| https://ffmpeg-cookbook.com/en/articles/install-ffmpeg | Install FFmpeg on Windows, macOS and Linux: PATH and Setup Checks | 2026-04-08 |
| https://www.ffmpeg-micro.com/blog/ffmpeg-builds-for-windows-essentials-or-full-gyan-or-btbn | FFmpeg Builds for Windows: Essentials or Full, gyan or BtbN | 2026-10-29 |
| https://www.free-codecs.com/download/ffmpeg.htm | FFmpeg 9.1 Free Download - GyanD & BtbN Windows Builds |  |
| https://transloadit.com/devtips/how-to-install-ffmpeg-on-windows-a-complete-guide | How to install FFmpeg on Windows: a complete guide / Transloadit | 2024-09-15 |
| https://www.ffmpeg-micro.com/blog/how-to-install-ffmpeg-on-windows | How to Install FFmpeg on Windows / FFmpeg Micro | 2026-08-06 |
| https://ffmpeg.org/download.html | Download FFmpeg |  |

**Truy vấn:** `BtbN FFmpeg-Builds github windows`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://github.com/BtbN/FFmpeg-Builds | GitHub - BtbN/FFmpeg-Builds ? GitHub |  |
| https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases | Releases ? FFmpeg-Builds/FFmpeg-Builds ? GitHub |  |
| https://github.com/BtbN/FFmpeg-Builds/releases/tag/latest | Release Latest Auto-Build (2026-11-07 12:47) ? BtbN/FFmpeg-Builds ? GitHub | 2026-11-07 |
| https://github.com/BtbN/FFmpeg-Builds/releases?expanded=true | Releases ? BtbN/FFmpeg-Builds ? GitHub |  |
| https://github.com/BtbN/FFmpeg-Builds/releases | Releases ? BtbN/FFmpeg-Builds ? GitHub |  |
| https://github.com/BtbN/FFmpeg-Builds/releases?after=autobuild-2021-08-30-12-26 | Releases ? BtbN/FFmpeg-Builds ? GitHub |  |
| https://github.com/BtbN/FFmpeg-Builds/releases?after=autobuild-2021-08-28-12-20 | Releases ? BtbN/FFmpeg-Builds ? GitHub |  |
| https://code.ffmpeg.org/BtbN/FFmpeg-Builds | BtbN/FFmpeg-Builds - FFmpeg Forgejo |  |

**Truy vấn:** `web scraping robots.txt respectful crawl delay best practice`

| URL | Tiêu đề | Ngày |
|---|---|---|
| https://docs.aws.amazon.com/prescriptive-guidance/latest/web-crawling-system-esg-data/best-practices.html | Best practices for ethical web crawlers - AWS Prescriptive Guidance |  |
| https://scrape.do/blog/robots-txt | How to Find and Read robots.txt (Rules, Python, AI Bots) / Scrape.do | 2025-03-24 |
| https://evomi.com/blog/respecting-robots.txt-and-crawl-delay-ethical-scraping-that-still-scales | Respecting robots.txt and Crawl-Delay: Ethical Scraping That Still Scales | 2026-07-20 |
| https://scrapfly.io/blog/posts/web-scraping-best-practices | Web Scraping Best Practices: 11 Rules for Reliable and Respectful Scraping in 2026 |  |
| https://urlpipe.dev/guides/polite-scraping-robots-txt-and-rate-limits | Polite scraping: robots.txt, rate limits and pacing | 2026-09-24 |
| https://ftp.sjtu.edu.cn/pub/internet-drafts/draft-illyes-webbotauth-cbcp-01.html | Crawler best practices | 2026-10-22 |
| https://docs.aws.amazon.com/prescriptive-guidance/latest/web-crawling-system-esg-data/building-crawler.html | Building the web crawler - AWS Prescriptive Guidance |  |
| https://pitt.libguides.com/webscraping/bestpractices | Best Practices - Web Scraping @ Pitt - Guides at University of Pittsburgh | 2023-06-26 |

## D. Thống kê
- Nguồn đã mở/dùng làm bằng chứng (A): 14
- Nguồn bị chặn có ghi lại (B): 15 dòng
- Tổng URL khác nhau (A + C): 227
- Ngoài ra: 25 truy vấn "burst" chỉ để đo tải (không ghi kết quả), 7 truy vấn đo tham số.
