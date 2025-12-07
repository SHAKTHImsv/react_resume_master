import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./App.css"; // We'll put canvas CSS here

function App() {
  const [formData, setFormData] = useState({
    profileInfo: { fullName: "", designation: "", summary: "" },
    contactInfo: {
      email: "",
      phoneno: "",
      location: "",
      linkedin: "",
      github: "",
      website: ""
    },
    education: [],
    skills: [],
    projects: [],
    certification: [],
    internships: [],
    workshops: [],
    achievements: [],
    languages: [],
    interests: [],
  });

  const resumeRef = useRef();

  const handleChange = (e, section, index = null, field = null) => {
    if (typeof index === "number" && field === null) {
      const updated = [...formData[section]];
      updated[index] = e.target.value;
      setFormData({ ...formData, [section]: updated });
      return;
    }
    if (typeof index === "number" && field) {
      const updatedArray = [...formData[section]];
      updatedArray[index][field] = e.target.value;
      setFormData({ ...formData, [section]: updatedArray });
      return;
    }
    if (section.includes(".")) {
      const [parent, child] = section.split(".");
      setFormData({
        ...formData,
        [parent]: { ...formData[parent], [child]: e.target.value },
      });
      return;
    }
    setFormData({ ...formData, [section]: e.target.value });
  };

  const addItem = (section) => {
    const updated = { ...formData };
    const newItems = {
      education: { degree: "", institution: "", startDate: "", endDate: "" },
      projects: { name: "", description: "", github: "", livedemo: "" },
      certification: { title: "", issued: "", year: "" },
      internships: { title: "", description: "", started: "", ended: "" },
      achievements: { title: "", description: "" },
      languages: { name: "" },
    };
    if (["skills", "workshops", "interests"].includes(section)) {
      updated[section] = [...updated[section], ""];
    } else {
      updated[section] = [...updated[section], newItems[section]];
    }
    setFormData(updated);
  };

  const handleDownload = () => {
    const resume = resumeRef.current;

    html2canvas(resume, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(`${formData.profileInfo.fullName || "resume"}.pdf`);
    });
  };

  return (
    <>
    <div className="min-h-screen bg-pink-100 p-6">
      <h1 className="text-3xl font-bold mb-5 text-center">Resume Master</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* FORM SIDE */}
        <div className="p-5 bg-white shadow rounded max-h-screen overflow-auto">
          <h2 className="text-xl font-semibold mb-4">Fill Your Details</h2>

          {/* PROFILE INFO */}
          <h3 className="font-semibold mt-4">Profile Information</h3>
          {["fullName", "designation", "summary"].map((field) => (
            <input
              key={field}
              type="text"
              placeholder={field}
              className="border p-2 w-full mb-2 rounded"
              value={formData.profileInfo[field]}
              onChange={(e) => handleChange(e, `profileInfo.${field}`)}
            />
          ))}

          {/* CONTACT INFO */}
          <h3 className="font-semibold mt-4">Contact Info</h3>
          {["email", "phoneno", "location", "linkedin", "github", "website"].map((field) => (
            <input
              key={field}
              type="text"
              placeholder={field}
              className="border p-2 w-full mb-2 rounded"
              value={formData.contactInfo[field]}
              onChange={(e) => handleChange(e, `contactInfo.${field}`)}
            />
          ))}

          {/* DYNAMIC SECTIONS */}
          {["skills","education","projects","certification","internships","workshops","achievements","languages","interests"].map((section) => (
            <div key={section} className="mt-5">
              <h3 className="font-semibold capitalize">{section}</h3>

              {formData[section].map((item, idx) => {
                if (typeof item === "string") {
                  return (
                    <input
                      key={idx}
                      type="text"
                      className="border p-2 w-full mb-2 rounded"
                      value={item}
                      onChange={(e) => handleChange(e, section, idx)}
                    />
                  );
                }
                return Object.keys(item).map((field) => (
                  <input
                    key={field + idx}
                    type="text"
                    placeholder={field}
                    className="border p-2 w-full mb-2 rounded"
                    value={item[field]}
                    onChange={(e) => handleChange(e, section, idx, field)}
                  />
                ));
              })}

              <button
                onClick={() => addItem(section)}
                className="bg-purple-500 text-white px-3 py-1 rounded mt-1"
              >
                Add {section.slice(0, -1)}
              </button>
            </div>
          ))}

        </div>

        {/* PREVIEW SIDE */}
        <div className="p-5 bg-white shadow rounded max-h-screen overflow-auto">
          <h2 className="text-xl font-semibold mb-4">Live Preview</h2>

          <div ref={resumeRef} className="resume-canvas">
            {/* HEADER */}
            <div className="resume-header">
              <h1>{formData.profileInfo.fullName}</h1>
              <p className="designation">{formData.profileInfo.designation}</p>
              <p className="summary">{formData.profileInfo.summary}</p>

              <div className="contact-info">
                {formData.contactInfo.email && <p>📧 {formData.contactInfo.email}</p>}
                {formData.contactInfo.phoneno && <p>📱 {formData.contactInfo.phoneno}</p>}
                {formData.contactInfo.location && <p>📍 {formData.contactInfo.location}</p>}
                {formData.contactInfo.linkedin && <p>🔗 {formData.contactInfo.linkedin}</p>}
                {formData.contactInfo.github && <p>💻 {formData.contactInfo.github}</p>}
                {formData.contactInfo.website && <p>🌐 {formData.contactInfo.website}</p>}
              </div>
            </div>

            <div className="resume-section">
              {/* SKILLS */}
              {formData.skills.length > 0 && (
                <div className="skills">
                  <h3>Skills</h3>
                  <div className="tags">
                    {formData.skills.map((s,i)=> <span key={i}>{s}</span>)}
                  </div>
                </div>
              )}

              {/* LANGUAGES */}
              {formData.languages.length > 0 && (
                <div className="languages">
                  <h3>Languages</h3>
                  <div className="tags">
                    {formData.languages.map((l,i)=> <span key={i}>{l.name}</span>)}
                  </div>
                </div>
              )}

              {/* INTERESTS */}
              {formData.interests.length > 0 && (
                <div className="interests">
                  <h3>Interests</h3>
                  <div className="tags">
                    {formData.interests.map((i,item)=> <span key={item}>{item}</span>)}
                  </div>
                </div>
              )}

              {/* EDUCATION */}
              {formData.education.length > 0 && (
                <div className="education">
                  <h3>Education</h3>
                  {formData.education.map((edu,i)=> (
                    <div key={i} className="edu-item">
                      <p className="degree">{edu.degree}</p>
                      <p className="institution">{edu.institution}</p>
                      <p className="duration">{edu.startDate} - {edu.endDate}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* PROJECTS */}
              {formData.projects.length > 0 && (
                <div className="projects">
                  <h3>Projects</h3>
                  {formData.projects.map((p,i)=> (
                    <div key={i} className="project-item">
                      <p className="name">{p.name}</p>
                      <p className="description">{p.description}</p>
                      <p className="links">{p.github && `GitHub: ${p.github}`} {p.livedemo && `Live: ${p.livedemo}`}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* CERTIFICATIONS */}
              {formData.certification.length > 0 && (
                <div className="certifications">
                  <h3>Certifications</h3>
                  {formData.certification.map((c,i)=> <p key={i}>{c.title} — {c.issued} ({c.year})</p>)}
                </div>
              )}

              {/* INTERNSHIPS */}
              {formData.internships.length > 0 && (
                <div className="internships">
                  <h3>Internships</h3>
                  {formData.internships.map((iitem,i)=> (
                    <div key={i} className="intern-item">
                      <p>{iitem.title}</p>
                      <p>{iitem.description}</p>
                      <p>{iitem.started} - {iitem.ended}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* WORKSHOPS */}
              {formData.workshops.length > 0 && (
                <div className="workshops">
                  <h3>Workshops</h3>
                  <ul>
                    {formData.workshops.map((w,i)=> <li key={i}>{w}</li>)}
                  </ul>
                </div>
              )}

              {/* ACHIEVEMENTS */}
              {formData.achievements.length > 0 && (
                <div className="achievements">
                  <h3>Achievements</h3>
                  {formData.achievements.map((a,i)=> <p key={i}><strong>{a.title}</strong>: {a.description}</p>)}
                </div>
              )}
            </div>

          </div>

          <button className="mt-4 w-full bg-purple-500 text-white py-2 rounded" onClick={handleDownload}>
            Download PDF
          </button>
        </div>

      </div>
     
    </div> 
     <footer className="bg-black text-white flex items-center justify-center p-2 ml-0">
        <p className="text-lg">Crafted with love by Shakthivishwa</p>
      </footer>
      </>
  );
}

export default App;
