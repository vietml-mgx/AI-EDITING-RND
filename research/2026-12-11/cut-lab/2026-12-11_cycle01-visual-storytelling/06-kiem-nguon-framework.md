# 06 — Kiểm nguồn gốc các framework (nâng mức bằng chứng)

> Làm trong phiên 2026-12-11, khoảng 03:15–03:45 GMT+7, bằng web_search (provider parallel-free) + web_fetch. Ngày truy cập mọi URL dưới đây: **2026-12-11**.
> Quy ước: **L1** = nguồn thứ cấp đáng tin (bài giảng, blog nghề, tóm tắt). **L2** = đọc được **nguyên văn** từ nguồn gốc (hoặc bản scan / trích dẫn nguyên văn của nguồn gốc) và có ít nhất một nguồn thứ hai khớp. CUT LAB **không cầm sách giấy**; mọi "nguyên văn" là từ bản scan / trích đoạn trên web.
> File này thay thế bảng nguồn ở đầu [02](02-khung-visual-storytelling.md). Bảng ở 02 đã được sửa theo file này.

## Tóm tắt thay đổi mức

| Framework | Mức cũ (lần 2) | Mức mới | Lý do |
|---|---|---|---|
| Rule of Six — thứ tự 6 tiêu chí | L1 | **L2** | Nguyên văn sách (trích đoạn) + Murch tự nhắc lại năm 2020 |
| Rule of Six — bộ số 51/23/10/7/5/4 % | L0 | **L2** | Nguyên văn trong trích đoạn sách, 3 bản độc lập (1 bản OCR đọc "22 %" cho Story, xem ghi chú) |
| Hitchcock — quả bom dưới gầm bàn | L0 (xuất xứ) | **L2** | Nguyên văn tiếng Anh (Bordwell trích *Hitchcock/Truffaut*) + nguyên văn tiếng Pháp có số trang (Ciclic, tr. 58–59) |
| Kuleshov effect — có tồn tại không | L1 (khái niệm) | **L2 có điều kiện** | 3 nghiên cứu có đối chứng (2006, 2016, 2024) thấy hiệu ứng; 1 nghiên cứu 1992 không thấy; phim gốc đã mất |
| Eisenstein — 5 phương pháp montage | L1 | **L1+** | PDF *Film Form* có trên web nhưng web_fetch không đọc được PDF; định nghĩa lấy từ bản tóm tắt bài "Methods of Montage" (1929) + đoạn trích PDF trong kết quả tìm kiếm |
| Bruce Block — Contrast & Affinity | L0 (chưa kiểm) | **L2** (định nghĩa) / L1 (câu "contrast tăng cường độ") | Nguyên văn chương 2 (preview của nhà xuất bản + bản scan 2nd ed.) + tóm tắt thứ cấp |
| Edit blindness: luật continuity làm người xem ít thấy mối cắt | (chưa có) | **L2** (nghiên cứu) | Smith & Henderson 2008, abstract nguyên văn |
| Nhịp shot phim Hollywood tiến dần về dạng 1/f; ASL giảm còn ~4 s | (chưa có) | **L1** | Thông cáo Cornell 2010 về Cutting et al. |
| Jump cut YouTube hoạt động như ngữ điệu (prosody) | (chưa có) | **L1** | Esipova 2023, nghiên cứu định tính 160 jump cut |

---

## 1. Walter Murch — Rule of Six (*In the Blink of an Eye*)

**Nguyên văn đọc được** (trích đoạn sách, đăng lại trên blog khoá học UC Berkeley iSchool "Visual Narrative & Research Methods Sp 2012"; người đăng ghi đây là trích nguyên văn các trang của sách):

> "An ideal cut (for me) is the one that satisfies all the following six criteria at once: 1) it is true to the emotion of the moment; 2) it advances the story; 3) it occurs at a moment that is rhythmically interesting and 'right'; 4) it acknowledges what you might call 'eye-trace' — the concern with the location and movement of the audience's focus of interest within the frame; 5) it respects 'planarity' — the grammar of three dimensions transposed by photography to two (the questions of stage-line, etc.); 6) and it respects the three-dimensional continuity of the actual space…
> 1) Emotion 51% 2) Story 23% 3) Rhythm 10% 4) Eye-trace 7% 5) Two-dimensional plane of screen 5% 6) Three-dimensional space of action 4%
> Emotion, at the top of the list, is the thing that you should try to preserve at all costs. If you find you have to sacrifice certain of those six things to make a cut, sacrifice your way up, item by item, from the bottom."

- URL: https://blogs.ischool.berkeley.edu/i290-viznarr-s12/the-rule-of-six-walter-murch
- Khớp với: đoạn trích trong kết quả tìm kiếm của bản PDF ccrma.stanford.edu/courses/32n/Walter_Murch_Blink.pdf ("An ideal cut (for me) is the one that satisfies all these six criteria at once: 1 Emotion (51%) … 2 Story (22%) … 3 Rhythm (10%)…" — bản OCR này đọc thành 22 %, hai bản kia ghi 23 %; CUT LAB dùng 23 % và ghi chú sai khác OCR), và bản PDF portfolio.newschool.edu/…/Murch-Walter-in-the-blink-of-an-eye-RULEofSIX ("6) Three-dimensional space of action 4%").
- Murch tự nói lại (phỏng vấn Steve Hullfish, *Art of the Cut*, ProVideo Coalition, 2020-02-11): "That's the main point of my Rule of Six… Emotion, Story and Rhythm are the top three – with Emotion at the very top – and issues of continuity are at the bottom… my recommendation is to let go from the bottom of the list up." URL: https://www.provideocoalition.com/aotc-murch-books
- Xuất bản: sách gốc 1995, bản sửa lần 2 năm 2001, Silman-James Press (bản scan ghi "Copyright © 1995, 2001 by Walter Murch").

**Mức: L2.** Bộ số là của Murch, nhưng Murch trình bày nó như **trọng số minh hoạ** (trong bản ccrma: emotion "is worth more than all five of the things underneath it"), **không** phải số đo. Team được trích bộ số này kèm câu "theo Murch, là trọng số ước lượng".

**Không làm:** đối chiếu trang in. Các PDF trên ccrma / github / craftfilmschool là bản scan của sách còn bản quyền → **không tải về Download Vault**, chỉ trích dẫn ngắn.

## 2. Hitchcock — suspense vs surprise (quả bom dưới gầm bàn)

**Nguyên văn tiếng Anh** (David Bordwell trích *Hitchcock/Truffaut*):

> "We are now having a very innocent little chat. Let us suppose that there is a bomb underneath this table between us. Nothing happens, and then all of a sudden, 'Boom!' There is an explosion. The public is surprised… Now, let us take a suspense situation. The bomb is underneath the table and the public knows it… In the first case we have given the public fifteen seconds of surprise at the moment of the explosion. In the second case we have provided them with fifteen minutes of suspense."

- URL: https://www.davidbordwell.net/blog/2013/11/29/hitchcock-lessing-and-the-bomb-under-the-table (*Observations on film art*, 2013-11-29).
- **Nguyên văn tiếng Pháp, có số trang** (Ciclic / Upopi, "Hitchcock/Truffaut 1. Comment raconter ?", mục "Suspense vs surprise (p. 58-59)"): "Dans le premier cas, on a offert au public quinze secondes de surprise au moment de l'explosion. Dans le deuxième cas, nous lui offrons quinze minutes de suspense. **La conclusion de cela est qu'il faut informer le public chaque fois qu'on le peut, sauf quand la surprise est un twist**…" (= hãy báo cho khán giả biết mỗi khi có thể, trừ khi bất ngờ chính là cú twist). URL: https://upopi.ciclic.fr/analyser/le-cinema-la-loupe/hitchcocktruffaut-le-livre-des-secrets/hitchcocktruffaut-1-comment-raconter
- Cùng trang: Hitchcock nói whodunit chỉ gây "une curiosité dépourvue d'émotion" (tò mò không có cảm xúc); suspense cần cảm xúc, và cảm xúc phụ thuộc vào mức khán giả đồng nhất với người đang gặp nguy.
- Bordwell lưu ý: Hitchcock **không luôn làm theo** lời mình (Rebecca, Suspicion giới hạn thông tin theo nhân vật; Psycho dựa vào surprise).

**Mức: L2.** Hệ quả cho editor (diễn giải của CUT LAB, L0): (a) "open loop" kiểu giấu tên kỹ thuật trong reel gần với **tò mò** (curiosity) hơn là suspense theo nghĩa Hitchcock; (b) muốn có suspense thật trong reel phải cho người xem biết **trước** một cái nguy / cái sai, trong khi người trên hình **chưa** biết; (c) ngoại lệ do chính Hitchcock ghi: twist.

## 3. Kuleshov effect

| Nghiên cứu | Thấy hiệu ứng? | Đọc được gì | URL |
|---|---|---|---|
| Prince & Hensley 1992, *Cinema Journal* 31(2) | **Không** | Chỉ đọc metadata. Theo Calbi et al. 2017 (Frontiers in Psychology), kết quả âm tính có thể do **thiếu lực thống kê** (thí nghiệm một lượt) | https://www.jstor.org/stable/i252453 · https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.01684/full |
| Mobbs et al. 2006, *Social Cognitive and Affective Neuroscience* 1(2):95 | **Có** | Abstract nguyên văn: ghép mặt giống hệt với phim nền trung tính hoặc có cảm xúc "results in both altered attributions of facial expression and mental-state"; fMRI thấy khác biệt ở amygdala, thái dương… | https://authors.library.caltech.edu/records/7g1vk-ttb19 |
| Barratt et al. 2016, *Perception* 45(8):847–874 | Có (thiết kế cải tiến) | Abstract: "The original film footage is lost and recent attempts at replication have produced either conflicting or unreliable results." Nhóm làm lại với thiết kế cải tiến, có eye-tracking | https://research.cbs.dk/en/publications/does-the-kuleshov-effect-really-exist-revisiting-a-classic-film-e-2 |
| Cao et al. 2024, *PLOS ONE* e0308295 | **Có** | Chuỗi mặt–cảnh–mặt quay thật: cảnh sợ / vui làm người xem chấm mặt trung tính là âm / dương; 59 người (TN1), 31 người fMRI (TN2) | https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0308295 |

**Mức: L2 có điều kiện.** Có bằng chứng thực nghiệm rằng shot bên cạnh làm thay đổi cách người xem đọc một khuôn mặt **trung tính / mơ hồ**. Câu chuyện "thí nghiệm gốc của Kuleshov" vẫn là **truyền thuyết nghề** (phim gốc mất, lời kể khác nhau).
**Hệ quả cho editor (L0):** Kuleshov mạnh nhất khi mặt **trung tính hoặc mơ hồ** và hai shot được đọc như **có liên hệ không gian** (mặt nhìn → vật được nhìn). Mặt đang biểu cảm rõ thì shot bên cạnh khó lật nghĩa. Áp vào reel talking-head: B-roll đặt **ngay sau** một khoảnh khắc mặt đứng yên (nghe, nghĩ) sẽ "tô màu" cảm xúc cho khoảnh khắc đó.

## 4. Eisenstein — 5 phương pháp montage ("Methods of Montage", 1929; in trong *Film Form*)

Định nghĩa (tóm tắt bài 1929 trên chicagomediaworks.com, khớp đoạn trích PDF *Film Form* trong kết quả tìm kiếm):
- **Metric:** "fundamental criterion is the absolute lengths of the film pieces… Content is subordinated to the absolute length of the piece." Cảnh báo kèm theo: công thức quá phức tạp thì người xem cảm nhận "by measurement rather than by impression".
- **Rhythmic:** "the content within the frame is a factor possessing equal rights to the length."
- **Tonal:** dựng theo "dominant" cảm xúc, "the general tone" của mỗi mảnh.
- **Overtonal:** tính gộp mọi sức hút của mảnh phim (dominant + overtones).
- **Intellectual:** "conflict juxtaposition of intellectual affects".

URL: https://www.chicagomediaworks.com/2instructworks/3editing_doc/3editingeisenstein.html · PDF gốc (web_fetch không đọc được): https://monoskop.org/images/7/7c/Eisenstein_Sergei_Film_Form_Essays_in_Film_Theory_1977.pdf

**Mức: L1+.** **Áp vào reel (L0):** chuỗi 8-3-3-4-5 của @ant.lon là metric theo đúng nghĩa đen (số frame đặt trước, nội dung chịu theo). Cảnh báo "đo thay vì cảm" là lý do recipe hook-burst chỉ cho **một** chuỗi metric ở đầu video.

## 5. Bruce Block — *The Visual Story* (Contrast & Affinity)

Nguyên văn (preview của nhà xuất bản, bản 3 năm 2020, và bản scan bản 2):
> "Visual structure uses the Principle of Contrast & Affinity. This principle can be applied to all seven basic visual components." · "To put it simply, contrast means difference and affinity means similarity." · bảy thành phần: "space, line, shape, tone, color, movement, and rhythm."

Nội dung nguyên lý (tóm tắt thứ cấp): **tương phản của một thành phần làm tăng cường độ thị giác; tương đồng làm giảm** (Arthur Tasquin, "The Visual Journey – The 7 visual components").
URL: https://api.pageplace.de/preview/DT0400.9781317745709_A40141667/preview-9781317745709_A40141667.pdf · https://www.taylorfrancis.com/chapters/mono/10.4324/9781315794839-2/contrast-affinity-bruce-block · https://arthurtasquin.com/blog/visualjourney1

**Mức: L2** cho định nghĩa và bảy thành phần; L1 cho câu "contrast tăng cường độ". **Áp vào reel (quan sát L2, diễn giải L0):** DRueeCuDI01 dùng **tương phản tối đa về tone** ở mối cắt sang thẻ trắng (độ sáng 34 → 243) và **tương đồng tối đa về vị trí chữ** (điểm neo giữa khung). Đọc theo Block: tăng cường độ bằng tone, giữ dễ đọc bằng affinity của vị trí.

## 6. Nghiên cứu về sự chú ý khi xem phim (dùng để trả lời "vì sao")

- **Smith & Henderson 2008, "Edit Blindness", *Journal of Eye Movement Research* 2(2):11.** Abstract nguyên văn: "edits constructed according to the Continuity Editing Rules result in greater edit blindness than edits not adhering to the rules." Bài cũng nhắc kỹ thuật cắt theo ánh nhìn (gaze cue) theo Dmytryk (1986). URL: https://www.mdpi.com/1995-8692/2/2/11 — **L2.** Hệ quả: mối cắt theo luật continuity ít bị thấy hơn — khớp trực giác "dọn rác dưới B-roll được, trên mặt thì lộ" (G8 trong [01](01-quy-tac-cat-nha.md)), nhưng nghiên cứu đo trên phim truyện khung ngang, **chưa** trên reel dọc.
- **Cutting, DeLong & Nothelfer 2010, *Psychological Science*.** Theo thông cáo Cornell (2010-03-09): 150 phim 1935–2005; ASL giảm còn khoảng 4 s; chuỗi độ dài shot tiến gần dạng 1/f; tác giả nói mẫu này **không liên quan** tới việc phim hay hay dở. URL: https://news.cornell.edu/stories/2010/03/study-pattern-movies-mimics-found-our-brain — **L1.** Hệ quả: lời khuyên "đồ thị độ dài shot phải có đỉnh và thung lũng" (mục 6 của [02](02-khung-visual-storytelling.md)) có cơ sở gần; đừng dùng 1/f làm tiêu chuẩn chất lượng.
- **Esipova 2023, "Discontinuity as prosody", *Constellations (NYI)*.** 160 jump cut từ 12 video YouTube 2018–2023: jump cut làm việc như ngữ điệu — tách ý dài, đánh dấu câu chen / câu đùa, tách mục danh sách, chuỗi "ramp-up"; thường rơi ở ranh giới cụm ngữ điệu. URL: https://www.nyiconstellations.org/articles/issue-no-1-summer-2023/discontinuity-as-prosody-meaning-and-form-of-jump-cuts-on-youtube-1 — **L1** (định tính, mẫu nhỏ). Hệ quả: luật nhà "điểm cắt rơi vào khoảng lặng / cuối cụm" có thêm lý do: jump cut được đọc như **dấu câu**, nên đặt sai chỗ là "ngắt câu sai".
