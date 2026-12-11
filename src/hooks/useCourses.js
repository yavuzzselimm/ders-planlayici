import { useLocalStorage } from './useLocalStorage'
import {
  STORAGE_KEY,
  createCourse,
  createEmptyData,
  createTopic,
  generateId,
  normalizeData,
} from '../utils/dataModel'
import { startOfToday, toISODate } from '../utils/dateHelpers'

/**
 * Ders ve konu verisini yöneten custom hook.
 * Veri LocalStorage'da tutulur (useLocalStorage); bileşenler sadece buradaki fonksiyonları çağırır.
 * Kural: state'i asla doğrudan değiştirmiyoruz, her seferinde yeni dizi/nesne üretiyoruz.
 */
export function useCourses() {
  const [data, setData] = useLocalStorage(STORAGE_KEY, createEmptyData, normalizeData)

  function updateCourse(courseId, updater) {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.map((course) => (course.id === courseId ? updater(course) : course)),
    }))
  }

  function updateTopics(courseId, updater) {
    updateCourse(courseId, (course) => ({ ...course, topics: updater(course.topics) }))
  }

  // --- Ders işlemleri ---
  function addCourse(values) {
    setData((prev) => ({ ...prev, courses: [...prev.courses, createCourse(values)] }))
  }

  function editCourse(courseId, values) {
    // Sadece form alanlarını güncelle; topics gibi diğer alanlar korunur.
    updateCourse(courseId, (course) => ({ ...course, ...values }))
  }

  // Ders silinince ona ait çalışma kayıtları da silinir; sahipsiz kayıt kalmasın.
  function deleteCourse(courseId) {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.filter((course) => course.id !== courseId),
      studyLogs: prev.studyLogs.filter((log) => log.courseId !== courseId),
    }))
  }

  // --- Konu işlemleri ---
  function addTopic(courseId, values) {
    updateTopics(courseId, (topics) => [...topics, createTopic(values)])
  }

  // Tamamlanınca hangi gün bitirildiğini de (doneAt) kaydediyoruz. Planlayıcı bunu kullanır:
  // bugün bitirilen konu gün sonuna kadar "bugünün planında" kalır, böylece bir görevi
  // bitirince yarının görevleri bugüne kaymaz. İşaret kaldırılınca doneAt silinir.
  function toggleTopic(courseId, topicId) {
    const todayIso = toISODate(startOfToday())
    updateTopics(courseId, (topics) =>
      topics.map((topic) => {
        if (topic.id !== topicId) return topic
        return topic.done
          ? { ...topic, done: false, doneAt: undefined } // JSON'a yazılırken undefined alanlar düşer
          : { ...topic, done: true, doneAt: todayIso }
      }),
    )
  }

  function editTopic(courseId, topicId, values) {
    updateTopics(courseId, (topics) =>
      topics.map((topic) => (topic.id === topicId ? { ...topic, ...values } : topic)),
    )
  }

  function deleteTopic(courseId, topicId) {
    updateTopics(courseId, (topics) => topics.filter((topic) => topic.id !== topicId))
  }

  // --- Çalışma kayıtları ---
  // values: { courseId, date, minutes } (önceden validateStudyLog ile kontrol edilmiş olmalı)
  function addStudyLog(values) {
    setData((prev) => ({
      ...prev,
      studyLogs: [...prev.studyLogs, { id: generateId(), ...values }],
    }))
  }

  function deleteStudyLog(logId) {
    setData((prev) => ({ ...prev, studyLogs: prev.studyLogs.filter((log) => log.id !== logId) }))
  }

  // --- Yedekleme ---
  // Tüm veriyi yedekten gelenle değiştirir (veri önceden parseBackup ile kontrol edilmiş olmalı).
  function replaceAllData(newData) {
    setData(newData)
  }

  return {
    data,
    replaceAllData,
    courses: data.courses,
    studyLogs: data.studyLogs,
    addStudyLog,
    deleteStudyLog,
    addCourse,
    editCourse,
    deleteCourse,
    addTopic,
    toggleTopic,
    editTopic,
    deleteTopic,
  }
}
