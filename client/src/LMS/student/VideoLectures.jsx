
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import "./VideoLectures.css";

const PROGRESS_KEY = "nfskills_lecture_progress";

// Get saved lecture progress
const getSavedProgress = () => {
  try {
    const savedProgress = localStorage.getItem(PROGRESS_KEY);
    return savedProgress ? JSON.parse(savedProgress) : null;
  } catch {
    return null;
  }
};

const initialCourses = [
  {
    id: "fullstack",
    courseId: "1",
    title: "Full Stack Development",
    category: "Web Development",
    lectures: [
      {
        id: "fs-1",
        title: "HTML & CSS Full Course",
        duration: "Full Course",
        youtubeUrl: "https://www.youtube.com/watch?v=dX8396ZmSPk",
        completed: false,
      },
      {
        id: "fs-2",
        title: "Frontend Web Development Bootcamp",
        duration: "Full Course",
        youtubeUrl: "https://www.youtube.com/watch?v=zJSY8tbf_ys",
        completed: false,
      },
    ],
  },
  {
    id: "aws",
    courseId: "2",
    title: "AWS Cloud Computing",
    category: "Cloud Computing",
    lectures: [
      {
        id: "aws-1",
        title: "AWS Tutorial for Beginners",
        duration: "22 Minutes",
        youtubeUrl: "https://www.youtube.com/watch?v=Nzv-tzU-UAw",
        completed: false,
      },
      {
        id: "aws-2",
        title: "AWS Certified Cloud Practitioner Full Course",
        duration: "Full Course",
        youtubeUrl: "https://www.youtube.com/watch?v=3hLmDS179YE",
        completed: false,
      },
    ],
  },
  {
    id: "azure",
    courseId: "3",
    title: "Microsoft Azure Cloud",
    category: "Cloud Computing",
    lectures: [
      {
        id: "az-1",
        title: "Microsoft Azure Fundamentals Full Course",
        duration: "Full Course",
        youtubeUrl: "https://www.youtube.com/watch?v=5abffC-K40c",
        completed: false,
      },
      {
        id: "az-2",
        title: "Azure Networking and Virtual Networks",
        duration: "Full Course",
        youtubeUrl: "https://www.youtube.com/watch?v=DFdOi0QVso4",
        completed: false,
      },
    ],
  },
  {
    id: "cybersecurity",
    courseId: "4",
    title: "Cybersecurity Fundamentals",
    category: "Security",
    lectures: [
      {
        id: "sec-1",
        title: "Harvard Introduction to Cybersecurity",
        duration: "Full Course",
        youtubeUrl: "https://www.youtube.com/watch?v=9HOpanT0GRs",
        completed: false,
      },
      {
        id: "sec-2",
        title: "Hands-On Cybersecurity and Ethical Hacking",
        duration: "Full Course",
        youtubeUrl: "https://www.youtube.com/watch?v=ug8W0sFiVJo",
        completed: false,
      },
    ],
  },
];

// Convert YouTube URL into embedded player URL
const getYouTubeEmbedUrl = (videoUrl) => {
  if (!videoUrl) return null;

  try {
    const url = new URL(videoUrl);
    const host = url.hostname.replace(/^www\./, "");

    let videoId = "";

    if (host === "youtu.be") {
      videoId = url.pathname.split("/")[1];
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else if (
        url.pathname.startsWith("/embed/") ||
        url.pathname.startsWith("/shorts/") ||
        url.pathname.startsWith("/live/")
      ) {
        videoId = url.pathname.split("/")[2];
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1`;
  } catch {
    return null;
  }
};

function VideoLectures() {
  const [searchParams] = useSearchParams();

  const requestedCourse = searchParams.get("course");

  const initialCourse =
    initialCourses.find(
      (course) => course.courseId === requestedCourse
    ) || initialCourses[0];

  // Load saved progress from localStorage
  const [courses, setCourses] = useState(() => {
    const savedProgress = getSavedProgress();

    if (!savedProgress || typeof savedProgress !== "object") {
      return initialCourses;
    }

    return initialCourses.map((course) => ({
      ...course,
      lectures: course.lectures.map((lecture) => ({
        ...lecture,
        completed:
          savedProgress[lecture.id] ?? lecture.completed,
      })),
    }));
  });

  const [selectedCourseId, setSelectedCourseId] = useState(
    initialCourse.id
  );

  const [activeLectureId, setActiveLectureId] = useState(
    initialCourse.lectures[0].id
  );

  const selectedCourse = courses.find(
    (course) => course.id === selectedCourseId
  );

  const activeLecture =
    selectedCourse.lectures.find(
      (lecture) => lecture.id === activeLectureId
    ) || selectedCourse.lectures[0];

  const embedUrl = getYouTubeEmbedUrl(activeLecture.youtubeUrl);

  // Calculate overall progress
  const allLectures = courses.flatMap(
    (course) => course.lectures
  );

  const completedCount = allLectures.filter(
    (lecture) => lecture.completed
  ).length;

  const pendingCount = allLectures.length - completedCount;

  // Save progress whenever course progress changes
  useEffect(() => {
    try {
      const progress = {};

      courses.forEach((course) => {
        course.lectures.forEach((lecture) => {
          progress[lecture.id] = lecture.completed;
        });
      });

      localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Unable to save lecture progress:", error);
    }
  }, [courses]);

  // Select course
  const handleSelectCourse = (course) => {
    setSelectedCourseId(course.id);
    setActiveLectureId(course.lectures[0].id);
  };

  // Mark lecture completed or pending
  const handleToggleStatus = (lectureId) => {
    setCourses((previousCourses) =>
      previousCourses.map((course) =>
        course.id === selectedCourseId
          ? {
              ...course,
              lectures: course.lectures.map((lecture) =>
                lecture.id === lectureId
                  ? {
                      ...lecture,
                      completed: !lecture.completed,
                    }
                  : lecture
              ),
            }
          : course
      )
    );
  };

  return (
    <div className="video-lectures">
      <div className="vl-header">
        <div>
          <h1>Video Lectures 🎥</h1>
          <p>
            Access your course-wise video lectures and track your learning.
          </p>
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

      <div className="vl-course-tabs">
        {courses.map((course) => (
          <button
            key={course.id}
            type="button"
            className={`vl-course-tab ${
              selectedCourseId === course.id ? "active" : ""
            }`}
            onClick={() => handleSelectCourse(course)}
          >
            {course.title}
            <small>{course.lectures.length}</small>
          </button>
        ))}
      </div>

      <div className="vl-workspace">
        <div className="vl-player-card">
          <div className="vl-player-frame">
            {embedUrl ? (
              <iframe
                key={activeLecture.id}
                src={embedUrl}
                title={activeLecture.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <div className="vl-player-placeholder">
                <span>🎬</span>
                <h2>Lecture Video Not Available</h2>
                <p>
                  This lecture does not have a valid embedded video yet.
                  Please check back later.
                </p>
              </div>
            )}
          </div>

          <div className="vl-player-meta">
            <div>
              <span className="vl-badge">
                {selectedCourse.category}
              </span>

              <h2>{activeLecture.title}</h2>
              <p>{activeLecture.duration}</p>
            </div>

            <button
              type="button"
              className={`vl-status-toggle ${
                activeLecture.completed ? "done" : "pending"
              }`}
              onClick={() => handleToggleStatus(activeLecture.id)}
            >
              {activeLecture.completed
                ? "✓ Completed"
                : "Mark Completed"}
            </button>
          </div>
        </div>

        <div className="vl-playlist-card">
          <div className="vl-playlist-head">
            <h3>{selectedCourse.title}</h3>
            <span>
              {selectedCourse.lectures.length} Lectures
            </span>
          </div>

          <div className="vl-lecture-list">
            {selectedCourse.lectures.map((lecture, index) => {
              const isPlaying = lecture.id === activeLectureId;

              return (
                <div
                  key={lecture.id}
                  className={`vl-lecture-item ${
                    isPlaying ? "playing" : ""
                  }`}
                >
                  <div className="vl-lecture-info">
                    <span className="vl-index">
                      {index + 1}
                    </span>

                    <div>
                      <h4>{lecture.title}</h4>

                      <div className="vl-submeta">
                        <span>{lecture.duration}</span>

                        <span
                          className={`vl-chip ${
                            lecture.completed
                              ? "completed"
                              : "pending"
                          }`}
                        >
                          {lecture.completed
                            ? "Completed"
                            : "Pending"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="vl-lecture-actions">
                    <button
                      type="button"
                      className="vl-play-btn"
                      onClick={() =>
                        setActiveLectureId(lecture.id)
                      }
                    >
                      {isPlaying ? "Selected" : "View"}
                    </button>

                    <button
                      type="button"
                      className="vl-check-btn"
                      onClick={() =>
                        handleToggleStatus(lecture.id)
                      }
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
    </div>
  );
}

export default VideoLectures;
