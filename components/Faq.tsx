const QUESTIONS = [
  ["Which files can I upload?", "PDF, DOCX, TXT and Markdown, up to 50 MB each."],
  ["How do I know an answer is right?", "Open the citation and read the passage it came from. Treat an answer without a source as a guess."],
  ["Can I ask about only some documents?", "Yes. Use the document selector in chat to narrow the question."],
  ["Can I bring in files from Google Drive?", "Yes, from Settings. Notion and Figma are marked coming soon."],
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="flow">
      <h2 id="faq-title" className="faq-title">Questions people ask</h2>
      {QUESTIONS.map(([question, answer]) => (
        <details key={question} className="faq-item">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
