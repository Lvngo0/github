// Google Sheets에 연결된 Apps Script (확장 프로그램 > Apps Script 에 붙여넣기)
// 시트 1행 헤더(선택): 시간 | 이름 | 학번 | 점수 | 총점 | 답안

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name,
    data.studentId,
    data.score,
    data.total,
    data.answers
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

// 브라우저로 URL을 열었을 때 배포가 잘 됐는지 확인용
function doGet() {
  return ContentService.createTextOutput("OK");
}
