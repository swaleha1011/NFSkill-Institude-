import { useState } from "react";
import "./VideoLectures.css";

const initialCourses = [
  {
    id: "fullstack",
    title: "Full Stack Development",
    category: "Web Development",
    enrolled: true,
    lectures: [
      {
        id: "fs-1",
        title: "HTML5 & Semantic Layout Foundations",
        duration: "18:40",
        youtubeId: "UB1O30fR-EE",
        completed: true,
      },
      {
        id: "fs-2",
        title: "Modern CSS Grid, Flexbox & Responsive UI",
        duration: "24:15",
        youtubeId: "JJSoEo8JSnc",
        completed: false,
      },
      {
        id: "fs-3",
        title: "React Components, State & API Integration",
        duration: "31:05",
        youtubeId: "SqcY0GlETPk",
        completed: false,
      },
    ],
  },
  {
    id: "aws",
    title: "AWS Cloud Computing",
    category: "Cloud Computing",
    enrolled: true,
    lectures: [
      {
        id: "aws-1",
        title: "Cloud Concepts & IAM Security Basics",
        duration: "16:20",
        youtubeId: "ulprqHHWlng",
        completed: true,
      },
      {
        id: "aws-2",
        title: "EC2 Instances, VPC & S3 Storage",
        duration: "27:50",
        youtubeId: "SOTamWNgDKc",
        completed: false,
      },
    ],
  },
  {
    id: "azure",
    title: "Microsoft Azure Cloud",
    category: "Cloud Computing",
    enrolled: true,
    lectures: [
      {
        id: "az-1",
        title: "Azure Portal, Resource Groups & Identity",
        duration: "21:10",
        youtubeId: "NPEsD6DJ9hA",
        completed: false,
      },
      {
        id: "az-2",
        title: "Virtual Networks & App Service Deployments",
        duration: "25:35",
        youtubeId: "3e6L6v3v7yM",
        completed: false,
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Fundamentals",
    category: "Security",
    enrolled: false,
    lectures: [
      {
        id: "sec-1",
        title: "Threat Landscape & Network Defense",
        duration: "19:45",
        youtubeId: "inWWhr5tnEA",
        completed: false,
      },
      {
        id: "sec-2",
        title: "Access Controls, Hashing & Incident Response",
        duration: "22:30",
        youtubeId: "z5nc9MDbvkw",
        completed: false,
      },
    ],
  },
];

function VideoLectures() {
  const [courses, setCourses] = useState(initialCourses);
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourses[0].id);
  const [activeLectureId, setActiveLectureId] = useState(initialCourses[0].lectures[0].id);

  const selectedCourse =
    courses.find((course) => course.id === selectedCourseId) || courses[0];

  const activeLecture =
    selectedCourse.lectures.find((lec) => lec.id === activeLectureId) ||
    selectedCourse.lectures[0];

  const allLectures = courses.flatMap((c) => c.lectures);
  const completedCount = allLectures.filter((l) => l.completed).length;
  const pendingCount = allLectures.length - completedCount;

  const handleSelectCourse = (course) => {
    setSelectedCourseId(course.id);
    if (course.enrolled && course.lectures.length > 0) {
      setActiveLectureId(course.lectures[0].id);
    }
  };

  const handlePlayLecture = (lectureId) => {
    if (!selectedCourse.enrolled) return;
    setActiveLectureId(lectureId);
  };

  const handleToggleStatus = (lectureId) => {
    if (!selectedCourse.enrolled) return;
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== selectedCourse.id) return course;
        return {
          ...course,
          lectures: course.lectures.map((lec) =>
            lec.id === lectureId ? { ...lec, completed: !lec.completed } : lec
          ),
        };
      })
    );
  };

  const handleDemoEnroll = () => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === selectedCourse.id ? { ...course, enrolled: true } : course
      )
    );
    if (selectedCourse.lectures.length > 0) {
      setActiveLectureId(selectedCourse.lectures[0].id);
    }
  };

  return (
    <div className="video-lectures">
      <div className="vl-header">
        <div>
          <h1>Video Lectures</h1>
          <p>Watch course-wise lessons, track completion, and continue your modules.</p>
        </div>

        <div className="vl-stats">
          <div className="vl-stat-pill">
            <strong>{completedCount}</strong>
            <span>Completed</span>
          </div>
          <div className="vl-stat-pill pending">
            <strong>{pendingCount}</strong>
            <span>Pending</span>
          </div>
        </div>
      </div>

      {/* Course Selector Tabs */}
      <div className="vl-course-tabs" role="tablist" aria-label="Courses">
        {courses.map((course) => {
          const isActive = course.id === selectedCourse.id;
          return (
            <button
              key={course.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`vl-course-tab ${isActive ? "active" : ""} ${
                !course.enrolled ? "locked" : ""
              }`}
              onClick={() => handleSelectCourse(course)}
            >
              <span>{course.title}</span>
              <small>{course.enrolled ? "Enrolled" : "Locked"}</small>
            </button>
          );
        })}
      </div>

      {!selectedCourse.enrolled ? (
        <div className="vl-lock-card">
          <h3>Enrollment Required (Demo Gate)</h3>
          <p>
            You are not enrolled in <strong>{selectedCourse.title}</strong>. Demo access
            checks enrollment on the client only—secure access requires backend
            authentication.
          </p>
          <button
            type="button"
            className="vl-btn-primary"
            onClick={handleDemoEnroll}
          >
            Unlock Demo Access
          </button>
        </div>
      ) : (
        <div className="vl-workspace">
          {/* YouTube Player Panel */}
          <div className="vl-player-card">
            <div className="vl-player-frame">
              <iframe
                src={`https://www.youtube.com/embed/${activeLecture.youtubeId}`}
                title={activeLecture.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="vl-player-meta">
              <div>
                <span className="vl-badge">{selectedCourse.category}</span>
                <h2>{activeLecture.title}</h2>
                <p>Duration: {activeLecture.duration}</p>
              </div>

              <button
                type="button"
                className={`vl-status-toggle ${
                  activeLecture.completed ? "done" : "pending"
                }`}
                onClick={() => handleToggleStatus(activeLecture.id)}
              >
                {activeLecture.completed ? "Completed" : "Mark Completed"}
              </button>
            </div>
          </div>

          {/* Course Lecture List */}
          <div className="vl-playlist-card">
            <div className="vl-playlist-head">
              <h3>{selectedCourse.title}</h3>
              <span>{selectedCourse.lectures.length} Lectures</span>
            </div>

            <div className="vl-lecture-list">
              {selectedCourse.lectures.map((lecture, index) => {
                const isPlaying = lecture.id === activeLecture.id;
                return (
                  <div
                    key={lecture.id}
                    className={`vl-lecture-item ${isPlaying ? "playing" : ""}`}
                  >
                    <div className="vl-lecture-info">
                      <span className="vl-index">{index + 1}</span>
                      <div>
                        <h4>{lecture.title}</h4>
                        <div className="vl-submeta">
                          <span>{lecture.duration}</span>
                          <span
                            className={`vl-chip ${
                              lecture.completed ? "completed" : "pending"
                            }`}
                          >
                            {lecture.completed ? "Completed" : "Pending"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="vl-lecture-actions">
                      <button
                        type="button"
                        className="vl-play-btn"
                        onClick={() => handlePlayLecture(lecture.id)}
                      >
                        {isPlaying ? "Playing" : "Play Video"}
                      </button>
                      <button
                        type="button"
                        className="vl-check-btn"
                        onClick={() => handleToggleStatus(lecture.id)}
                        title="Toggle completion status"
                      >
                        {lecture.completed ? "Undo" : "Done"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoLectures;