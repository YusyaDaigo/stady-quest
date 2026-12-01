import {
  EXAM_CATALOG
} from "./exams/examCatalog";

function MainMenu({ selectExam }) {
  return (
    <div>
      <h1>Study QUEST</h1>

      <h2>学習する試験を選択</h2>

      {EXAM_CATALOG.map((exam) => (
        <button
          key={exam.id}
          onClick={() =>
            selectExam(exam.id)
          }
        >
          {exam.icon} {exam.label}
        </button>
      ))}
      <div
        style={{
          marginTop: "28px",
          textAlign: "center",
          fontSize: "14px",
        }}
      >
        <a
          href="mailto:studyquest.support.jp@gmail.com"
          style={{
            color: "inherit",
            textDecoration: "underline",
            textUnderlineOffset: "3px",
          }}
        >
          お問い合わせ
        </a>
        <div
          style={{
            marginTop: "6px",
            fontSize: "12px",
            overflowWrap: "anywhere",
          }}
        >
          studyquest.support.jp@gmail.com
        </div>
        <div style={{ marginTop: "14px" }}>
          <a
            href="/terms.html"
            style={{
              color: "inherit",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            利用規約
          </a>
        </div>
      </div>
    </div>
  );
}

export default MainMenu;
