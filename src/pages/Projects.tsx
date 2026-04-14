import { useEffect, useState } from "react";
import { getUserProjects, deleteProject } from "../services/projectService";
import type { Project } from "../types";
import { Trash2 } from "lucide-react";
import { StatusBadge } from "../components/StatusBadge";
import { ERROR_MESSAGES } from "../constants";

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const unsubscribe = getUserProjects(setProjects);
    return unsubscribe;
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm(ERROR_MESSAGES.DELETE_CONFIRMATION)) {
      await deleteProject(id);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Meus Projetos</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">Gerencie todos os seus projetos</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="text-left px-8 py-5 font-medium text-slate-600 dark:text-slate-300">
                Nome
              </th>
              <th className="text-left px-8 py-5 font-medium text-slate-600 dark:text-slate-300">
                Descrição
              </th>
              <th className="text-left px-8 py-5 font-medium text-slate-600 dark:text-slate-300">
                Status
              </th>
              <th className="w-32"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {projects.map((project) => (
              <tr
                key={project.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <td className="px-8 py-6 font-medium text-slate-900 dark:text-white">
                  {project.name}
                </td>
                <td className="px-8 py-6 text-slate-600 dark:text-slate-400">
                  {project.description}
                </td>
                <td className="px-8 py-6">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-8 py-6 text-right">
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition"
                  >
                    <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
                  </button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-8 py-20 text-center text-slate-500 dark:text-slate-400"
                >
                  Nenhum projeto encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
