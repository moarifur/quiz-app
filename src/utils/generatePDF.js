import jsPDF from "jspdf";

export const generatePDF = (questions, answers) => {
    const doc = new jsPDF();

    questions.forEach((q, index) => {
        doc.text(
            `${index + 1}. ${q.question}`,
            10,
            10 + index * 20
        );

        doc.text(
            `Answer: ${answers[index]}`,
            10,
            15 + index * 20
        );
    });

    doc.save("quiz-result.pdf");
};