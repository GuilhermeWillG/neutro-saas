import { useEffect, useState } from "react";
import { getUserProjects } from "../services/projectService";
import type { Project } from "../types";
import { FolderOpen, TrendingUp, Award, Calendar } from "lucide-react";
import { Card } from "../components/Card";
import { StatusBadge } from "../components/StatusBadge";
import { Button } from "../components/Button";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = getUserProjects((data) => {
      setProjects(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const activeProjects = projects.filter((p) => p.status === "active").length;

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-2">
          Bem-vindo de volta! 👋
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Aqui está um resumo rápido da sua atividade
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Projects Card */}
        <Card variant="elevated" interactive>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Projetos totais
              </p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">
                {projects.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <FolderOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
            Todos os projetos criados
          </p>
        </Card>

        {/* Active Projects Card */}
        <Card variant="elevated" interactive>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Projetos ativos
              </p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">
                {activeProjects}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
            Em progresso agora
          </p>
        </Card>

        {/* Plan Card */}
        <Card variant="elevated" interactive>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Seu plano
              </p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">
                Pro
              </p>
            </div>
            <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
            Recursos premium ativo
          </p>
        </Card>

        {/* Last Update Card */}
        <Card variant="elevated">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Última atualização
              </p>
              <p className="text-lg font-black text-slate-900 dark:text-white mt-2">
                Hoje
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
            14 de abril, 2026
          </p>
        </Card>
      </div>

      {/* Recent Projects Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Projetos recentes
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {projects.length} projeto{projects.length !== 1 ? "s" : ""} no total
            </p>
          </div>
          <Link to="/projects">
            <Button variant="secondary" size="sm">
              Ver todos
            </Button>
          </Link>
        </div>

        {/* Projects List */}
        <Card>
          {loading ? (
            <div className="p-12 text-center">
              <p className="text-slate-500 dark:text-slate-400">
                Carregando projetos...
              </p>
            </div>
          ) : projects.length === 0 ? (
            <div className="p-12 text-center">
              <FolderOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400 font-medium">
                Nenhum projeto ainda
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mt-1 mb-4">
                Comece criando seu primeiro projeto
              </p>
              <Link to="/projects">
                <Button size="sm">Criar projeto</Button>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Nome
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Descrição
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {projects.slice(0, 5).map((project, idx) => (
                    <tr
                      key={project.id}
                      className={`border-b transition-colors ${
                        idx !==
                        (projects.length > 5 ? 4 : projects.length - 1)
                          ? "border-slate-100 dark:border-slate-800"
                          : ""
                      } hover:bg-slate-50 dark:hover:bg-slate-800/50`}
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {project.name}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
                          {project.description}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={project.status} size="sm" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}