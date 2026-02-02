"use client";

import { useParams } from "next/navigation";
import { useCOSOStore } from "@/app/store/cosoStore";
import { C3_DATA } from "@/app/data/c3";
import { C3_RECOMMENDATIONS } from "@/app/data/c3-recommendations";
import html2pdf from "html2pdf.js";
import { useEffect } from "react";
import Image from "next/image";
import logo_mini from "@/public/logo_mini.png";
import logo_name from "@/public/logo_name.png";

export default function COSOPdfPage() {
  const { component } = useParams();
  const { getAnswerByQuestionId, getGlobalScore } = useCOSOStore();
  const score = getGlobalScore();

    useEffect(() => {
    const stored = localStorage.getItem("coso_answers");
    if (stored) {
        useCOSOStore.setState({
        answers: JSON.parse(stored),
        });
    }
    }, []);

  useEffect(() => {
    const el = document.getElementById("pdf-root");
    if (!el) return;

    html2pdf()
      .set({
        filename: `COSO_C${component}_Audit.pdf`,
        margin: 15,
        image: { type: "jpeg", quality: 0.95 },
        html2canvas: {
          scale: 2,
          backgroundColor: "#ffffff",
        },
        jsPDF: { unit: "mm", format: "a4" },
      })
      .from(el)
      .save();
  }, [component]);


  return (
    <div
      id="pdf-root"
      style={{
        fontFamily: "Arial, sans-serif",
        color: "#000",
        background: "#fff",
        padding: "24px",
      }}
    >
        <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "24px" }}>
                <div >
                    <Image src={logo_mini} alt="Logo" width={100} />
                </div>
                <div >
                    <Image src={logo_name} alt="Logo" width={100} />
                </div>
            </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <div >
                <h1 style={{ fontSize: "20px", marginBottom: "8px" }}>
                    COSO – Composante {component}
                </h1>

                <p style={{ fontSize: "14px", marginBottom: "20px" }}>
                    Score global : <strong>{score}%</strong>
                </p>
            </div>
            <div >
                <h1 style={{ fontSize: "14px", marginBottom: "8px" }}>
                    Date : {new Date().toLocaleDateString()}
                </h1>
                <h1 style={{ fontSize: "14px", marginBottom: "8px" }}>
                    Temps : {new Date().toLocaleTimeString()}
                </h1>
            </div>
        </div>


      {C3_DATA.principles.map((p) => (
        <div key={p.id} style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "16px", marginBottom: "6px" }}>
            {p.title}
          </h2>

          {p.questions.map((q) => {
            const answer = getAnswerByQuestionId(q.id);
            if (!answer) return null;

            const rec =
              C3_RECOMMENDATIONS[q.id as keyof typeof C3_RECOMMENDATIONS]?.[answer as keyof (typeof C3_RECOMMENDATIONS)[keyof typeof C3_RECOMMENDATIONS]];

            return (
              <div
                key={q.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                  marginBottom: "6px",
                }}
              >
                <p style={{ fontSize: "13px", fontWeight: "bold" }}>
                  {q.text}
                </p>
                <p style={{ fontSize: "13px" }}>
                  Réponse : <strong>{answer}</strong>
                </p>
                <p style={{ fontSize: "13px" }}>
                  Recommandation : {rec}
                </p>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
