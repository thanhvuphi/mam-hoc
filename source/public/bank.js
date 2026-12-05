// Each row contains a prompt, the correct response, two distractors and a worked explanation.
(function () {
  const bank = {};
  function add(key, rows) {
    bank[key] = rows.trim().split('\n').map((row, i) => {
      const [q, correct, other, last, why] = row.split('|');
      if (!why) throw Error('Invalid question in ' + key);
      const answer = (i + Number(key[0]) + Number(key[2])) % 3;
      const options = [other, last];
      options.splice(answer, 0, correct);
      return {q, options, answer, why};
    });
  }
  add('1-1-math', `
Có 3 bút đỏ và 2 bút xanh. Có tất cả mấy chiếc bút?|5|4|6|Bắt đầu từ 3, em đếm thêm hai lần: 4, 5. Vậy 3 + 2 = 5 chiếc bút.
Số nào đứng ngay sau số 7?|8|6|9|Đếm theo thứ tự: 6, 7, 8, 9. Ngay sau 7 là 8.
Có 6 con vịt, 2 con lên bờ. Còn mấy con dưới ao?|4|8|5|Hai con lên bờ nên số vịt dưới ao ít đi. Lấy 6 − 2 = 4 con.
Đồ vật nào có mặt dạng hình tròn?|Mặt đồng xu tròn|Mặt quyển vở|Mặt viên gạch vuông|Đường bao của mặt đồng xu tròn là một đường cong khép kín, không có góc.
Số nào bé nhất trong ba số 4, 9, 2?|2|4|9|Khi đếm từ 1, em gặp 2 trước 4 và 9. Vì vậy 2 bé nhất.`);
  add('1-2-math', `
Số gồm 4 chục và 3 đơn vị là số nào?|43|34|47|Bốn chục là 40. Thêm 3 đơn vị ta được 40 + 3 = 43.
Lan có 25 que tính và được thêm 12 que. Lan có bao nhiêu que?|37|27|13|Cộng chục với chục: 20 + 10 = 30. Cộng đơn vị: 5 + 2 = 7. Gộp lại được 37 que.
Bút chì dài 12 cm, bút sáp dài 8 cm. Bút nào dài hơn?|Bút chì|Bút sáp|Hai bút bằng nhau|Hai độ dài có cùng đơn vị cm. Vì 12 lớn hơn 8 nên bút chì dài hơn.
Hôm nay là thứ Ba. Ngày mai là thứ mấy?|Thứ Tư|Thứ Hai|Thứ Năm|Các ngày liên tiếp là thứ Hai, thứ Ba, thứ Tư. Ngày liền sau thứ Ba là thứ Tư.
Có 48 nhãn vở, đã dùng 6 nhãn. Còn mấy nhãn?|42|44|54|Bớt 6 ở hàng đơn vị: 8 − 6 = 2. Giữ 4 chục nên còn 42 nhãn.`);
  add('2-1-math', `
Tính 36 + 27.|63|53|73|6 + 7 = 13, viết 3 nhớ 1 chục. Có 3 + 2 + 1 = 6 chục, nên kết quả là 63.
Thùng có 52 quả bóng. Lấy ra 18 quả thì còn mấy quả?|34|44|36|Bớt 10 quả còn 42. Bớt tiếp 8 quả còn 34, vậy 52 − 18 = 34.
Dây đỏ dài 2 dm. Dây đỏ dài bao nhiêu xăng-ti-mét?|20 cm|2 cm|12 cm|Một đề-xi-mét bằng 10 cm. Hai đề-xi-mét bằng 10 + 10 = 20 cm.
Bình nặng 7 kg, túi nặng hơn bình 5 kg. Túi nặng bao nhiêu?|12 kg|2 kg|11 kg|Túi nặng hơn bình nên cộng phần nặng hơn: 7 + 5 = 12 kg.
Điền số còn thiếu: 18, 20, 22, …, 26.|24|23|25|Mỗi số tăng thêm 2. Lấy 22 + 2 = 24 rồi kiểm tra 24 + 2 = 26.`);
  add('2-2-math', `
Có 5 đĩa, mỗi đĩa 2 bánh. Có tất cả mấy bánh?|10|7|12|Đếm theo từng đôi: 2, 4, 6, 8, 10. Vậy 2 × 5 = 10 bánh.
Chia đều 20 chiếc kẹo vào 5 túi. Mỗi túi có mấy chiếc?|4|5|15|Tìm số kẹo trong một túi bằng phép chia: 20 : 5 = 4. Kiểm tra 4 × 5 = 20.
Chữ số 6 trong số 364 có giá trị bao nhiêu?|60|6|600|Trong 364, số 6 đứng ở hàng chục. Sáu chục bằng 60.
Đường gấp khúc gồm hai đoạn dài 8 cm và 7 cm. Đường đó dài bao nhiêu?|15 cm|1 cm|16 cm|Độ dài đường gấp khúc bằng tổng độ dài các đoạn. Lấy 8 + 7 = 15 cm.
Tổ Một trồng 14 cây, tổ Hai trồng 11 cây. Hai tổ trồng tất cả bao nhiêu cây?|25 cây|3 cây|24 cây|Cụm “tất cả” yêu cầu gộp số cây của hai tổ. Ta tính 14 + 11 = 25 cây.`);
  add('3-1-math', `
Một hộp có 7 bút. Có 6 hộp như vậy thì có bao nhiêu bút?|42|13|36|Mỗi nhóm có 7 bút và có 6 nhóm. Lấy 7 × 6 = 42 bút.
Có 29 quả cam, xếp vào các túi, mỗi túi 4 quả. Xếp đầy mấy túi và thừa mấy quả?|7 túi, thừa 1 quả|6 túi, thừa 5 quả|8 túi, thừa 1 quả|4 × 7 = 28 và 29 − 28 = 1. Một quả còn lại chưa đủ để xếp thêm một túi.
Một đoạn dây dài 48 cm. Một phần sáu đoạn dây dài bao nhiêu?|8 cm|6 cm|42 cm|Chia 48 cm thành 6 phần bằng nhau. Mỗi phần dài 48 : 6 = 8 cm.
Tính 5 + 3 × 4.|17|32|20|Thực hiện phép nhân trước: 3 × 4 = 12. Sau đó cộng 5 + 12 = 17.
Gấp 9 lên 4 lần được số nào?|36|13|5|Gấp một số lên 4 lần nghĩa là nhân số đó với 4. Lấy 9 × 4 = 36.`);
  add('3-2-math', `
Hình chữ nhật dài 8 cm, rộng 5 cm. Chu vi là bao nhiêu?|26 cm|40 cm|13 cm|Chu vi là tổng bốn cạnh: 8 + 5 + 8 + 5 = 26 cm. Tích hai cạnh cho diện tích.
Hình vuông có cạnh 6 cm. Diện tích bằng bao nhiêu?|36 cm²|24 cm²|12 cm²|Mỗi hàng có 6 ô vuông đơn vị và có 6 hàng. Diện tích là 6 × 6 = 36 cm².
Số nào lớn nhất?|47 210|47 201|46 999|So từ trái sang phải. 47 nghìn lớn hơn 46 nghìn. Trong hai số đầu, 210 lớn hơn 201.
Một quyển vở giá 6 000 đồng. Mua 3 quyển, trả 20 000 đồng thì nhận lại bao nhiêu?|2 000 đồng|18 000 đồng|14 000 đồng|Ba quyển hết 6 000 × 3 = 18 000 đồng. Tiền nhận lại là 20 000 − 18 000 = 2 000 đồng.
Buổi đọc sách bắt đầu lúc 8 giờ 10 phút, kết thúc lúc 8 giờ 45 phút. Buổi đọc kéo dài bao lâu?|35 phút|55 phút|45 phút|Hai thời điểm cùng thuộc giờ thứ 8. Lấy 45 − 10 = 35 phút.`);
  add('4-1-math', `
Chữ số 7 trong số 572 316 có giá trị bao nhiêu?|70 000|7 000|700 000|Đếm hàng từ phải sang trái. Chữ số 7 ở hàng chục nghìn nên có giá trị 70 000.
Số “ba triệu không trăm linh năm nghìn hai trăm” viết thế nào?|3 005 200|3 050 200|3 500 200|Tách theo lớp: lớp triệu là 3, lớp nghìn là 005, lớp đơn vị là 200. Ghép lại được 3 005 200.
Hai tấn và ba tạ bằng bao nhiêu ki-lô-gam?|2 300 kg|2 030 kg|230 kg|Hai tấn bằng 2 000 kg. Ba tạ bằng 300 kg. Cộng lại được 2 300 kg.
Làm tròn số 63 728 đến hàng nghìn được số nào?|64 000|63 000|63 700|Chữ số hàng trăm là 7, lớn hơn hoặc bằng 5. Tăng hàng nghìn từ 3 lên 4 rồi thay các chữ số sau bằng 0.
Hai cạnh liền nhau của một hình chữ nhật tạo thành góc gì?|Góc vuông|Góc nhọn|Góc bẹt|Hình chữ nhật có bốn góc vuông. Ở mỗi đỉnh, hai cạnh liền nhau gặp nhau và tạo một góc vuông.`);
  add('4-2-math', `
Phân số nào bằng 3/4?|6/8|4/5|3/8|Nhân cả tử số lẫn mẫu số với 2: 3 × 2 = 6 và 4 × 2 = 8. Phân số giữ nguyên giá trị.
Tính 2/7 + 3/7.|5/7|5/14|6/7|Các phần đều là phần bảy. Cộng số phần 2 + 3 = 5 và giữ mẫu số 7.
Một khu vườn rộng 240 m². Rau chiếm 3/8 diện tích. Phần trồng rau rộng bao nhiêu?|90 m²|30 m²|120 m²|Một phần tám khu vườn là 240 : 8 = 30 m². Ba phần như vậy rộng 30 × 3 = 90 m².
Trung bình cộng của 18, 22 và 26 là bao nhiêu?|22|33|66|Cộng ba số được 66. Có ba số nên chia 66 cho 3, được 22.
Hai tổ có tổng cộng 34 bạn. Tổ A nhiều hơn tổ B 4 bạn. Tổ B có bao nhiêu bạn?|15 bạn|19 bạn|17 bạn|Bớt phần hơn 4 bạn khỏi tổng thì hai tổ bằng nhau. Tổ B có (34 − 4) : 2 = 15 bạn.`);
  add('5-1-math', `
Chữ số 8 trong số 2,085 có giá trị bằng bao nhiêu?|0,08|0,8|0,008|Sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn. Số 8 ở hàng phần trăm nên có giá trị 0,08.
Tính 12,5 + 3,76.|16,26|15,81|16,76|Viết 12,5 thành 12,50. Đặt dấu phẩy thẳng cột rồi cộng 12,50 + 3,76 = 16,26.
Một dải ruy băng dài 4,8 m, chia thành 4 phần bằng nhau. Mỗi phần dài bao nhiêu?|1,2 m|0,12 m|12 m|Đổi 4,8 m thành 48 dm rồi chia 4 được 12 dm, tức 1,2 m.
Một mảnh đất rộng 2,5 ha. Diện tích đó bằng bao nhiêu mét vuông?|25 000 m²|2 500 m²|250 000 m²|Một héc-ta bằng 10 000 m². Lấy 2,5 × 10 000 = 25 000 m².
Tính 3,4 × 0,2.|0,68|6,8|0,068|Tính 34 × 2 = 68. Hai thừa số có tổng cộng hai chữ số sau dấu phẩy, nên tích là 0,68.`);
  add('5-2-math', `
Lớp có 40 bạn, trong đó 15% tham gia đội cờ. Có mấy bạn trong đội cờ?|6 bạn|15 bạn|4 bạn|Một phần trăm của 40 là 0,4. Lấy 40 × 15 : 100 = 6 bạn.
Một xe đi 90 km trong 2 giờ. Vận tốc trung bình là bao nhiêu?|45 km/giờ|180 km/giờ|88 km/giờ|Vận tốc bằng quãng đường chia cho thời gian. Lấy 90 : 2 = 45 km/giờ.
Chiếc hộp hình hộp chữ nhật dài 5 cm, rộng 4 cm, cao 3 cm. Thể tích bằng bao nhiêu?|60 cm³|12 cm³|20 cm³|Diện tích đáy là 5 × 4 = 20 cm². Nhân thêm chiều cao 3 cm được 60 cm³.
Một hình tam giác có đáy 12 m và chiều cao tương ứng 7 m. Diện tích là bao nhiêu?|42 m²|84 m²|19 m²|Nhân độ dài đáy với chiều cao rồi chia 2: 12 × 7 : 2 = 42 m².
Hộp có 2 bi đỏ và 3 bi xanh. Số bi đỏ chiếm bao nhiêu phần trăm tổng số bi?|40%|60%|20%|Có 2 + 3 = 5 viên bi. Tỉ số của số bi đỏ và tổng số bi là 2 : 5 = 0,4. Đổi sang tỉ số phần trăm được 40%.`);
  add('1-1-vi', `
Tiếng nào bắt đầu bằng âm m?|mơ|bơ|cơ|Đọc chậm từng tiếng: mờ – ơ – mơ. Tiếng “mơ” bắt đầu bằng m.
Tiếng nào có vần an?|bàn|bên|bông|Đánh vần “bờ – an – ban – huyền – bàn”. Phần vần là an.
Chọn tiếng có thanh sắc.|lá|là|lạ|Dấu sắc nghiêng lên ở chữ á. “Là” mang thanh huyền và “lạ” mang thanh nặng.
Điền vào chỗ trống: Con … kêu meo meo.|mèo|bò|cá|Âm thanh “meo meo” là tiếng của mèo. Đọc cả câu: “Con mèo kêu meo meo.”
Đọc câu “Bé Na ôm bà.” Ai ôm bà?|Bé Na|Bà|Mẹ|Em đọc từ đầu câu để tìm người làm việc “ôm bà”. Đó là bé Na.`);
  add('1-2-vi', `
Đọc câu “Sau cơn mưa, bé thấy cầu vồng.” Bé thấy gì?|Cầu vồng|Đám mây|Mặt trăng|Tìm từ sau tiếng “thấy” trong câu. Bé thấy cầu vồng sau cơn mưa.
Từ nào viết đúng tên đồ dùng để ngồi?|ghế|gế|ghé|Trước ê ta viết gh. Tên đồ dùng để ngồi có âm ê và thanh sắc, viết là “ghế”.
Chọn dấu ở cuối câu “Em tên là gì…”|Dấu chấm hỏi|Dấu chấm|Dấu phẩy|Câu này dùng để hỏi tên người khác, nên cuối câu đặt dấu chấm hỏi: “Em tên là gì?”
Trong câu “Chim sẻ hót trên cành”, tiếng nào có vần ot?|hót|chim|cành|Tiếng “hót” gồm âm h, vần ot và thanh sắc. Hai tiếng còn lại có vần im và anh.
Câu nào sắp xếp đúng?|Bé tưới cây.|Tưới bé cây.|Cây bé tưới đang.|Nói người làm trước là “bé”, sau đó là việc làm “tưới cây”. Đọc được câu trọn ý: “Bé tưới cây.”`);
  add('2-1-vi', `
Từ nào chỉ hoạt động?|nhảy|xanh|sách|Ta có thể nói “bạn nhỏ đang nhảy”. “Xanh” chỉ màu sắc và “sách” chỉ đồ vật.
Chọn cách viết tên người đúng.|Mai Anh|mai Anh|Mai anh|Tên riêng người Việt viết hoa chữ cái đầu mỗi tiếng. Vì vậy cả “Mai” và “Anh” đều viết hoa.
Đọc “Sáng nay, Bin nhặt chiếc khăn rồi đưa cho cô giáo.” Bin đưa vật gì cho cô?|Chiếc khăn|Quyển vở|Cây bút|Đọc lại việc đầu tiên: Bin nhặt chiếc khăn. Đó chính là vật Bin đưa cho cô.
Tiếng nào điền vào chỗ trống để chỉ một đồ dùng học tập: “… kẻ”?|thước|thuốc|thược|“Thước kẻ” là đồ dùng giúp em kẻ đường thẳng. Tiếng đúng là thước, có vần ươc và thanh sắc.
Câu nào dùng để hỏi?|Bạn ở đâu?|Bạn đang đọc sách.|Hoa nở rồi.|Cụm “ở đâu” yêu cầu người nghe cho biết địa điểm. Câu đó kết thúc bằng dấu chấm hỏi.`);
  add('2-2-vi', `
Từ nào chỉ đặc điểm của quả chanh trong câu “Quả chanh nhỏ và chua”?|chua|quả|chanh|Em tự hỏi “quả chanh thế nào?”. Từ “chua” nói về vị của quả nên là từ chỉ đặc điểm.
Đọc “Trời đổ mưa. An mở ô che cho em nhỏ.” An làm gì để em nhỏ khỏi ướt?|Mở ô che cho em|Chạy về nhà|Gấp ô lại|Câu thứ hai kể việc An mở ô. Chiếc ô chắn mưa cho em nhỏ.
Chọn dấu thích hợp sau “cam” trong câu “Mẹ mua cam … xoài và táo.”|Dấu phẩy|Dấu chấm hỏi|Dấu chấm|Cam, xoài và táo là các thứ cùng được liệt kê. Ta dùng dấu phẩy giữa cam và xoài.
Em vô ý làm rơi bút của bạn. Em nên nói gì?|Mình xin lỗi, để mình nhặt giúp bạn.|Xin chào bạn!|Chúc mừng bạn!|Khi vô ý gây phiền cho bạn, em xin lỗi rồi làm một việc cụ thể để sửa lỗi, ở đây là nhặt bút.
Cặp từ nào có nghĩa trái ngược nhau?|cao – thấp|chạy – nhảy|bút – vở|“Cao” và “thấp” chỉ hai đặc điểm chiều cao đối lập. Ví dụ: cây cau cao, bụi hoa thấp.`);
  add('3-1-vi', `
Câu nào có hình ảnh so sánh?|Mặt hồ như tấm gương.|Mặt hồ rất êm.|Mặt hồ có thuyền.|Từ “như” nối hai hình ảnh mặt hồ và tấm gương. Cả hai đều có thể phẳng và phản chiếu ánh sáng.
Từ nào chỉ hoạt động của em bé?|reo|tròn|áo|“Reo” là hành động phát ra tiếng khi vui mừng. Có thể đặt câu “Em bé reo lên.”
Trong câu “Buổi sáng, Mai quét sân”, cụm nào cho biết thời gian?|Buổi sáng|Mai|quét sân|Đặt câu hỏi “Mai quét sân khi nào?”. Câu trả lời là “buổi sáng”.
Điền chữ đúng vào câu “Bà kể một câu … cổ tích.”|chuyện|truyện tranh|chuyền|Cụm quen thuộc là “kể một câu chuyện”. “Chuyền” là chuyển vật từ người này sang người khác.
Đọc “Gió thổi rơi chiếc mũ. Nam chạy theo nhặt cho bà.” Vì sao Nam chạy theo chiếc mũ?|Để nhặt mũ giúp bà|Để chơi trốn tìm|Để xem trời mưa|Cụm “nhặt cho bà” nêu mục đích của Nam. Chi tiết này giúp em hiểu vì sao bạn chạy theo.`);
  add('3-2-vi', `
Câu nào phù hợp để đề nghị bạn nói nhỏ?|Bạn nói nhỏ một chút nhé!|Bạn đang nói gì?|Mình nghe tiếng chim.|Câu đầu trực tiếp đề nghị người nghe thực hiện việc “nói nhỏ”. Từ “nhé” làm lời đề nghị nhẹ nhàng.
Trong câu “Bên bờ ao, hoa súng nở tím”, cụm nào trả lời câu hỏi “Ở đâu?”?|Bên bờ ao|hoa súng|nở tím|Câu hỏi “Hoa súng nở tím ở đâu?” yêu cầu tìm địa điểm. Cụm chỉ nơi chốn là “bên bờ ao”.
Đọc “Tú vun đất quanh gốc cây rồi lấy nước tưới.” Việc nào xảy ra trước?|Vun đất quanh gốc|Lấy nước tưới|Hái quả|Từ “rồi” nối hai việc theo thứ tự thời gian. Việc vun đất đứng trước từ “rồi” nên xảy ra trước.
Từ nào cùng nghĩa với “chăm chỉ”?|siêng năng|vội vàng|lơ đãng|Người siêng năng cố gắng làm việc đều đặn. Đó cũng là nghĩa của “chăm chỉ”.
Chọn câu có dấu ngoặc kép đánh dấu lời nói trực tiếp.|Mẹ bảo: “Con cất sách nhé!”|Mẹ bảo con cất sách.|Mẹ nhìn quyển sách.|Câu đầu ghi nguyên lời mẹ nói. Dấu hai chấm báo hiệu lời nói và ngoặc kép bao quanh lời ấy.`);
  add('4-1-vi', `
Từ nào là danh từ trong câu “Đàn bướm bay qua vườn”?|vườn|bay|qua|“Vườn” gọi tên một nơi nên là danh từ. “Bay” chỉ hoạt động của đàn bướm.
Từ nào là tính từ trong câu “Con đường làng uốn quanh ngọn đồi xanh”?|xanh|đồi|đường|“Xanh” miêu tả màu sắc của ngọn đồi nên là tính từ. Đồi và đường đều là danh từ.
Câu nào sử dụng biện pháp nhân hoá?|Bông cúc mỉm cười trong nắng.|Bông cúc có cánh vàng.|Bông cúc mọc sát hàng rào.|“Mỉm cười” vốn là hoạt động của người. Gán hoạt động này cho bông cúc làm hình ảnh hoa sinh động hơn.
Trong từ “lấp lánh”, hai tiếng giống nhau ở phần nào?|Âm đầu|Phần vần|Cả âm đầu và vần|Tiếng “lấp” và “lánh” đều có âm đầu l. Hai phần vần là âp và anh, tạo thành từ láy âm đầu.
Đọc “Mưa xối xuống sân. Hà đứng dưới mái hiên, ôm chú mèo ướt vào lòng.” Chi tiết nào thể hiện Hà thương mèo?|Ôm chú mèo ướt vào lòng|Mưa xối xuống sân|Sân trường có mái hiên|Tình cảm của Hà thể hiện qua hành động chăm sóc con vật đang ướt. Chi tiết ôm mèo cho thấy sự dịu dàng đó.`);
  add('4-2-vi', `
Trong câu “Trên sân, các bạn nhỏ đang nhảy dây”, chủ ngữ là gì?|các bạn nhỏ|Trên sân|đang nhảy dây|Hỏi “Ai đang nhảy dây?” để tìm chủ ngữ. “Trên sân” chỉ nơi chốn, còn “đang nhảy dây” là vị ngữ.
Trạng ngữ trong câu “Nhờ được tưới đều, luống rau lớn rất nhanh” cho biết điều gì?|Nguyên nhân|Thời gian|Địa điểm|Cụm bắt đầu bằng “nhờ” giải thích vì sao luống rau lớn nhanh. Đó là trạng ngữ chỉ nguyên nhân.
Cách mở bài nào giới thiệu trực tiếp cây em định tả?|Giữa sân nhà em có một cây khế.|Tuổi thơ em có bao kỉ niệm.|Mỗi mùa mang một hương sắc riêng.|Câu đầu nêu ngay đối tượng là cây khế và vị trí của nó. Người đọc biết ngay bài sẽ miêu tả cây nào.
Câu nào sử dụng so sánh để tả tiếng suối?|Tiếng suối trong như tiếng đàn.|Tiếng suối vang cả khu rừng.|Suối chảy quanh tảng đá.|Từ “như” nối tiếng suối với tiếng đàn. Điểm giống nhau được nhấn mạnh là âm thanh trong trẻo.
Đọc “Bầy chim thôi ríu rít. Mặt trời khuất sau đồi, bóng cây dài trên cỏ.” Cảnh được tả vào lúc nào?|Chiều muộn|Giữa trưa|Sáng sớm|Mặt trời khuất sau đồi và bóng cây dài là những dấu hiệu của cuối buổi chiều. Hai chi tiết cùng gợi ra thời điểm ấy.`);
  add('5-1-vi', `
Trong câu “Nam đọc sách rồi cất nó vào cặp”, từ “nó” thay cho từ nào?|sách|Nam|cặp|Nam cất vật vừa đọc vào cặp. Đại từ “nó” thay cho “sách”, giúp câu tránh lặp từ.
Từ “chân” trong cụm nào được dùng với nghĩa chuyển?|chân núi|bàn chân em|đau chân trái|“Chân núi” chỉ phần dưới cùng của núi, có vị trí tương tự chân trong cơ thể. Hai cụm còn lại chỉ bộ phận cơ thể.
Chọn từ đồng nghĩa với “bao la” khi tả biển.|mênh mông|trong vắt|êm đềm|“Bao la” và “mênh mông” cùng gợi một không gian rộng lớn. Hai từ còn lại nói về độ trong hay sự yên tĩnh.
Chọn kết từ thích hợp: “Con đường còn xa … chúng em vẫn bước đều.”|nhưng|vì|để|Hai ý có sự tương phản: đường xa mà các bạn vẫn đi đều. Từ “nhưng” thể hiện quan hệ đó.
Đọc “Mỗi sáng, ông đặt một bát nước dưới gốc cây để chim sẻ uống.” Chi tiết nào nói rõ mục đích của ông?|để chim sẻ uống|mỗi sáng|dưới gốc cây|Cụm mở đầu bằng “để” trả lời câu hỏi ông làm vậy để làm gì. Hai cụm còn lại nêu thời gian và vị trí.`);
  add('5-2-vi', `
Câu nào là câu ghép?|Gió ngừng thổi, mặt hồ phẳng lặng.|Mặt hồ xanh và trong.|Mấy chú cá đang bơi sát bờ.|Câu đầu có hai cụm chủ ngữ – vị ngữ: “gió / ngừng thổi” và “mặt hồ / phẳng lặng”. Mỗi cụm tạo thành một vế câu.
Hai câu “Hoa giấy đã nở. Hoa giấy phủ kín cổng nhà.” liên kết bằng cách nào?|Lặp từ ngữ|Thay thế từ ngữ|Dùng từ nối “vì vậy”|Cụm “hoa giấy” xuất hiện ở cả hai câu. Việc lặp lại giúp người đọc nhận ra hai câu cùng nói về một loài cây.
Điền cặp từ thích hợp: “… trời mưa to … trận bóng phải hoãn.”|Vì – nên|Tuy – nhưng|Không những – mà còn|Trời mưa to là nguyên nhân, trận bóng phải hoãn là kết quả. Cặp “vì – nên” diễn đạt quan hệ ấy.
Đọc “Linh ghi lại từng lần thử. Sang lần thứ năm, chiếc diều giấy cuối cùng cũng bay.” Phẩm chất nào nổi bật nhất của Linh?|Kiên trì|Rụt rè|Nóng vội|Linh thử nhiều lần, ghi lại kết quả và tiếp tục đến lần thứ năm. Những việc đó thể hiện sự kiên trì.
Câu nào nêu lí lẽ phù hợp cho ý kiến “Lớp nên có một góc đọc sách”?|Góc đọc giúp các bạn dễ tìm sách và chia sẻ điều đã đọc.|Hôm qua trời có mưa.|Chiếc bàn ấy màu nâu.|Một lí lẽ cần giải thích vì sao ý kiến đáng được ủng hộ. Lợi ích tìm và chia sẻ sách trực tiếp làm rõ đề xuất lập góc đọc.`);
  add('1-1-en', `
Khi gặp bạn, em nói lời chào nào?|Hello!|Bye!|Red!|“Hello!” nghĩa là “Xin chào!”. “Bye!” dùng khi tạm biệt, còn “red” là màu đỏ.
Từ nào chỉ một quả bóng?|ball|pen|cat|“Ball” là quả bóng. Em thử hình dung quả bóng và đọc từ “ball”.
Từ “cat” chỉ con vật nào?|Con mèo|Con chó|Con gà|“Cat” là con mèo. Khi nhìn thấy mèo, em có thể chỉ vào nó và nói “a cat”.
Quả cà chua chín có màu đỏ. Từ nào có nghĩa là “đỏ”?|red|blue|green|“Red” chỉ màu đỏ. “Blue” chỉ màu xanh dương và “green” chỉ màu xanh lá.
Từ “two” chỉ số mấy?|2|1|3|Em đếm “one, two, three”, tương ứng với 1, 2, 3. “Two” đứng thứ hai.`);
  add('1-2-en', `
Em dùng một quyển sách để đọc. Chọn từ chỉ quyển sách.|book|bag|bike|“Book” là quyển sách. “Bag” là chiếc túi, còn “bike” là xe đạp.
Từ tiếng Anh nào chỉ con cá?|fish|dog|bird|“Fish” là con cá. Em có thể nói “a fish” khi chỉ vào một con cá.
Từ “yellow” chỉ màu nào?|Màu vàng|Màu đen|Màu hồng|“Yellow” là màu vàng, như màu của quả chuối chín.
Bạn vẫy tay lúc ra về. Em chọn lời nào?|Goodbye!|Hello!|A pen.|“Goodbye!” nghĩa là “Tạm biệt!”. Em dùng khi rời đi hoặc tiễn bạn.
Từ nào bắt đầu bằng cùng chữ cái với “sun”?|six|cat|fox|“Sun” và “six” đều có chữ đầu là s. Hãy nhìn chữ đầu của từng từ rồi đọc to.`);
  add('2-1-en', `
Từ nào chỉ cây bút chì?|pencil|table|ruler|“Pencil” là bút chì. “Ruler” là thước kẻ và “table” là cái bàn.
Chọn từ chỉ người mẹ.|mother|brother|father|“Mother” là mẹ. “Brother” là anh hoặc em trai, còn “father” là bố.
Đọc “a green frog”. Chú ếch có màu gì?|Xanh lá|Xanh dương|Trắng|Trong cụm này, “frog” là ếch và “green” là xanh lá. Từ chỉ màu đứng trước tên con vật.
Hãy chọn số ứng với từ “eight”.|8|5|9|“Eight” là tám. Em có thể đếm “six, seven, eight” và giơ thêm một ngón ở mỗi số.
Khi nhận được quà, em nói gì?|Thank you!|Good night!|Stand up!|“Thank you!” là lời cảm ơn người tặng quà. “Good night!” là lời chúc ngủ ngon.`);
  add('2-2-en', `
Em thấy một chiếc xe đạp. Từ nào gọi đúng đồ vật này?|bike|kite|cake|“Bike” chỉ xe đạp. Chú ý chữ đầu: “kite” là cái diều.
Bé nói “I like milk.” Bé thích gì?|Sữa|Nước lọc|Nước cam|“I like” nghĩa là “mình thích”, còn “milk” là sữa. Ghép lại thành “Mình thích sữa.”
Em nghe cô nói “Sit down, please.” Em cần làm gì?|Ngồi xuống|Đứng lên|Mở sách|“Sit down” là ngồi xuống. “Please” làm lời yêu cầu lịch sự hơn.
Chọn từ có nghĩa là “con hổ”.|tiger|turtle|rabbit|“Tiger” là con hổ, “turtle” là con rùa và “rabbit” là con thỏ.
Trong câu “It is sunny”, thời tiết như thế nào?|Trời có nắng|Trời mưa|Trời lạnh|“Sunny” có nghĩa là có nắng. Em có thể liên hệ với “sun”, nghĩa là mặt trời.`);
  add('3-1-en', `
Điền từ vào câu “What is … name?” khi em hỏi tên bạn.|your|I|me|Hỏi tên người đối diện dùng “your name”, nghĩa là “tên của bạn”. Câu trả lời có thể là “My name is Mai.”
Bạn hỏi “How old are you?” Em trả lời câu nào?|I am eight.|I am fine.|It is blue.|“How old” hỏi tuổi. “I am eight” là cách nói em tám tuổi.
Chọn tiếng Anh cho câu “Đây là chiếc cặp của mình.”|This is my bag.|That is your cat.|These are my pens.|“This is” dùng để giới thiệu một vật ở gần. “My bag” là chiếc cặp của mình.
Đọc “Touch your nose!” rồi chọn việc cần làm.|Chạm tay vào mũi|Mở miệng|Nhắm mắt|“Touch” là chạm vào và “nose” là mũi. Em chạm tay vào mũi mình.
Điền vào câu “I … a student.”|am|is|are|Chủ ngữ “I” đi với “am”. Câu đầy đủ “I am a student” nghĩa là em là một học sinh.`);
  add('3-2-en', `
Điền từ: “There … two chairs in the room.”|are|is|am|“Two chairs” là hai chiếc ghế, ở số nhiều. Ta dùng “There are” trước một nhóm từ số nhiều.
Đọc “My ball is under the bed.” Quả bóng ở đâu?|Dưới giường|Trên giường|Cạnh cửa|“Under” nghĩa là “ở dưới” và “the bed” là chiếc giường. Vậy bóng ở dưới giường.
Chọn câu trả lời cho “Do you have a pet?” khi em có nuôi thú cưng.|Yes, I do.|Yes, it is.|I am ten.|Câu hỏi bắt đầu bằng “Do you…?”. Trả lời khẳng định ngắn dùng “Yes, I do.”
Đọc “My sister has a doll. She plays with it after school.” Em gái chơi với gì?|Búp bê|Quả bóng|Ô tô đồ chơi|“A doll” là một con búp bê. “It” trong câu sau chỉ lại con búp bê vừa nhắc tới.
Điền từ: “He has three ….”|kites|kite|a kite|“Three” là ba nên cần danh từ số nhiều. Thêm s vào “kite” thành “kites”.`);
  add('4-1-en', `
Chọn câu trả lời phù hợp: “What time do you get up?”|At six o’clock.|On Monday.|In the kitchen.|“What time” hỏi giờ. “At six o’clock” cho biết em thức dậy lúc sáu giờ.
Điền từ: “Mai … to school on Monday.”|goes|go|going|Khi nói về thói quen ở hiện tại với “Mai”, động từ “go” đổi thành “goes”.
Em có thể bơi. Chọn câu trả lời cho “Can you swim?”|Yes, I can.|Yes, I do.|Yes, I am.|Câu hỏi dùng “can” để hỏi khả năng. Em nhắc lại “can” trong câu trả lời ngắn.
Đọc “We have English on Wednesdays.” Lớp học Tiếng Anh vào ngày nào?|Thứ Tư|Thứ Năm|Thứ Ba|“Wednesday” là thứ Tư. “On Wednesdays” cho biết việc đó diễn ra vào các ngày thứ Tư.
Điền từ: “My birthday is … May.”|in|on|at|Dùng “in” trước tên tháng khi chỉ nêu tháng. Câu này có nghĩa là sinh nhật em vào tháng Năm.`);
  add('4-2-en', `
Đọc “My aunt works in a hospital. She is a nurse.” Cô của bạn nhỏ làm nghề gì?|Y tá|Giáo viên|Nông dân|“Hospital” cho biết nơi làm việc là bệnh viện. Câu tiếp theo nêu rõ “a nurse”, tức là y tá.
Điền từ: “The boys are … football now.”|playing|play|plays|“Now” cho biết hoạt động đang diễn ra. Sau “are”, dùng động từ thêm -ing là “playing”.
Chọn câu hỏi để biết giá chiếc áo.|How much is this shirt?|What colour is this shirt?|Where is this shirt?|“How much” dùng để hỏi giá. “What colour” hỏi màu, còn “where” hỏi vị trí.
Đọc “It is rainy today. Ben takes an umbrella.” Vì sao Ben mang ô?|Vì trời mưa|Vì trời có tuyết|Vì trời nóng|“Rainy” nghĩa là có mưa. Chiếc ô giúp Ben tránh bị ướt khi ra ngoài.
Điền từ: “I was at the zoo … Sunday.”|last|next|tomorrow|“Was” nói về quá khứ. “Last Sunday” là Chủ nhật vừa qua, phù hợp với thời điểm đã xảy ra.`);
  add('5-1-en', `
Điền từ: “Hoa usually … her homework after dinner.”|does|do|doing|“Usually” cho biết đây là thói quen. Với chủ ngữ “Hoa”, động từ “do” chuyển thành “does”.
Bạn hỏi “How often do you go swimming?” Câu nào trả lời đúng trọng tâm?|Twice a week.|At the pool.|With my dad.|“How often” hỏi mức độ thường xuyên. “Twice a week” cho biết hoạt động lặp lại hai lần mỗi tuần.
Đọc “We visited our grandparents last weekend. We helped them in the garden.” Các bạn đã giúp ông bà ở đâu?|Trong vườn|Trong bếp|Ở thư viện|Cụm “in the garden” ở câu thứ hai nêu địa điểm. “Last weekend” trong câu đầu chỉ thời gian.
Điền từ: “Yesterday, I … a picture of my school.”|drew|draw|draws|“Yesterday” là hôm qua nên dùng quá khứ đơn. Dạng quá khứ của “draw” là “drew”.
Đọc “I would like to be a writer because I love telling stories.” Vì sao bạn nhỏ muốn trở thành nhà văn?|Vì bạn thích kể chuyện|Vì bạn thích nấu ăn|Vì bạn thích đi tàu|Tìm ý sau “because”: “I love telling stories” nghĩa là “mình rất thích kể chuyện”. Đó là lí do chọn nghề.`);
  add('5-2-en', `
Chọn câu hỏi phù hợp với câu trả lời “Go straight and turn left.”|How can I get to the museum?|How was your trip?|How often do you read?|Câu trả lời chỉ đường: đi thẳng rồi rẽ trái. Vì vậy cần câu hỏi cách đến bảo tàng.
Điền từ: “This river is … than that stream.”|longer|longest|long|Từ “than” báo hiệu so sánh hai sự vật. Với tính từ ngắn “long”, thêm -er thành “longer”.
Đọc “We will visit the beach next Saturday if it is sunny.” Các bạn dự định đi biển khi nào?|Thứ Bảy tới|Thứ Bảy tuần trước|Chủ nhật tới|“Next Saturday” nghĩa là thứ Bảy tới. “If it is sunny” nêu điều kiện để thực hiện dự định.
Điền từ: “There … a sports festival at our school next month.”|will be|was|were|“Next month” chỉ thời gian tương lai. Cấu trúc “There will be…” cho biết sẽ có một sự kiện.
Đọc “Minh walked to the library because his bike was broken.” Minh đến thư viện bằng cách nào?|Đi bộ|Đi xe đạp|Đi xe buýt|Động từ “walked” cho biết Minh đi bộ. Xe đạp xuất hiện trong câu để giải thích lí do Minh phải đi bộ.`);
  if (typeof window !== 'undefined') window.BANK = bank;
  if (typeof module !== 'undefined' && module.exports) module.exports = bank;
})();
