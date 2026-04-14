import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "../firebase/config";

const projectsRef = collection(db, "projects");

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "completed";
  userId: string;
  createdAt: any;
}

// CRUD
export const addProject = async (data: Omit<Project, "id" | "userId" | "createdAt">) => {
  if (!auth.currentUser) throw new Error("Usuário não autenticado");
  await addDoc(projectsRef, {
    ...data,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
  });
};

export const getUserProjects = (callback: (projects: Project[]) => void) => {
  if (!auth.currentUser) return () => {};
  const q = query(projectsRef, where("userId", "==", auth.currentUser.uid));
  return onSnapshot(q, (snapshot) => {
    const projects = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Project[];
    callback(projects);
  });
};

export const updateProject = async (id: string, data: Partial<Project>) => {
  await updateDoc(doc(db, "projects", id), data);
};

export const deleteProject = async (id: string) => {
  await deleteDoc(doc(db, "projects", id));
};