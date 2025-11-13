import React from "react";
import "./ProfilePage.css";
import profileBanner from "../../assets/images/profile-banner.jpeg";
import profileImage from "../../assets/images/Ajay-Profile.jpg";

// Dummy data for social media links and user details
const userData = {
  name: "Ajay Vishwakarma",
  title: "Full Stack Developer | Tech Enthusiast",
  location: "Bhopal, Madhya Pradesh, India",
  about:
    "As a passionate Full Stack Developer, I thrive on building robust, scalable, and user-friendly web applications. My expertise spans both front-end and back-end technologies, ensuring a seamless and intuitive experience for users. I believe in writing clean, efficient code and am always eager to learn new technologies to solve complex problems.",
  email: "viajay181@gmail.com",
  dob: "01 Sep 2001",
  phone: "(+91) 7828376038", 

  // Dummy Image Links
  //profilePic: "https://via.placeholder.com/150/007bff/FFFFFF?text=AV", // Blue circle with text
  //bannerImage: "https://via.placeholder.com/800x200/0056b3/FFFFFF?text=Profile+Banner", // Blue banner

  socialLinks: {
    github: "https://github.com/codeupajay",
    linkedin: "https://www.linkedin.com/in/ajay-vishwakarma01/",
    instagram: "https://www.instagram.com/the__deny_", 
    twitter: "#", 
  },
  education: [
    {
      degree: "Master of Computer Applications",
      institution: "Technocrats Institute of Technology, Bhopal, Madhya Pradesh, India",
      year: "2022 - 2024",
    },
    {
      degree: "Bechelor of Science",
      institution: "Barkatullah University, Bhopal, Madhya Pradesh, India",
      year: "2019 - 2022",
    },
  ],
};

const ProfilePage = () => {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-card">
        {/* Banner Image */}
        <div className="profile-banner">
          <img src={profileBanner} alt="Profile Banner" />
          {/* Optional: Edit Icon for Banner */}
          {/* <span className="edit-icon banner-edit">✏️</span> */}
        </div>

        {/* Profile Picture */}
        <div className="profile-pic-wrapper">
          <img src={profileImage} alt={userData.name} className="profile-pic" />
          {/* Optional: Edit Icon for Profile Pic */}
          {/* <span className="edit-icon profile-pic-edit">✏️</span> */}
        </div>

        {/* User Details */}
        <div className="user-details">
          <h2 className="user-name">{userData.name}</h2>
          <p className="user-title">{userData.title}</p>
          <p className="user-location">📍 {userData.location}</p>

          <p className="user-about">{userData.about}</p>

          {/* Contact Info */}
          <div className="contact-info">
            <p>📧 {userData.email}</p>
            <p>🎂 {userData.dob}</p> {/* Birth Date */}
            <p>📞 {userData.phone}</p>
          </div>

          {/* Education Section */}
          <div className="education-section">
            <h3>Education</h3>
            {userData.education.map((edu, index) => (
              <div key={index} className="education-item">
                <h4 className="degree">{edu.degree}</h4> {/* h4 for UG/PG */}
                <p className="institution">
                  {edu.institution} ({edu.year})
                </p>{" "}
                {/* p for college & year */}
              </div>
            ))}
          </div>

          <div className="profile-footer-info">
            <p className="follow-me">Follow me on</p>

            <div className="social-icons-footer">
              {/* <span className="follow-text">Follow me on:</span> */}
              {/* Social Media Icons - Replace with actual icons (e.g., Font Awesome) */}
              {userData.socialLinks.instagram && (
                <a
                  href={userData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="fa-brands fa-instagram"></i>
                </a>
              )}
              {userData.socialLinks.linkedin && (
                <a
                  href={userData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="fa-brands fa-linkedin"></i>
                </a>
              )}
              {userData.socialLinks.github && (
                <a
                  href={userData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="fa-brands fa-github"></i>
                </a>
              )}
              {userData.socialLinks.twitter && (
                <a
                  href={userData.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="fa-brands fa-x-twitter"></i>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
