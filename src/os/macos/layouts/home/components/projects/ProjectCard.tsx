import { useWindows } from '@/os/macos/providers/WindowContext';
import { projectDetailsPath } from '@/os/macos/routes';
import type { PROJECTS } from '@/os/macos/data/projects';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function ProjectCard({
  project,
  onExtraClick,
}: {
  onExtraClick?: (projectId?: string) => void;
  project: (typeof PROJECTS)[0];
}) {
  const [hovered, setHovered] = useState(false);
  const { openWindow } = useWindows();
  const navigate = useNavigate();
  const cardImageSrc = project.gallery?.[0] ?? project.overviewImage;
  const getProjectGradient = (color: string) => {
    switch (color.toLowerCase()) {
      case 'red':
        return 'from-red-600/25 via-pink-600/15 to-rose-600/25';
      case 'blue':
        return 'from-blue-600/25 via-cyan-600/15 to-sky-600/25';
      case 'green':
        return 'from-green-600/25 via-emerald-600/15 to-teal-600/25';
      case 'purple':
        return 'from-purple-600/25 via-violet-600/15 to-indigo-600/25';
      case 'orange':
        return 'from-orange-600/25 via-amber-600/15 to-yellow-600/25';
      default:
        return 'from-blue-600/25 via-purple-600/15 to-pink-600/25';
    }
  };

  const openProjectDetails = (projectId: string) => {
    openWindow('project_details');
    navigate(projectDetailsPath(projectId));
    onExtraClick?.(projectId);
  };
  return (
    <div className="relative z-10 w-full">
      <div
        onClick={() => openProjectDetails(project.id)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group"
        style={{
          position: 'relative',
          height: 380,
          borderRadius: 16,
          cursor: 'pointer',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          boxShadow: hovered ? `0 12px 36px ${project.projectColor}33` : '0 2px 12px rgba(0,0,0,0.08)',
          transition: 'all 0.25s ease',
          overflow: 'hidden',
        }}
      >
        <img
          src={cardImageSrc}
          alt={`${project.projectName} preview`}
          width={640}
          height={840}
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.7s ease',
          }}
          className="group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
        <div className={`absolute inset-0 bg-gradient-to-br ${getProjectGradient(project.projectColor)}`} />

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            background: `linear-gradient(90deg, ${project.projectColor}, ${project.projectColor}88)`,
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            padding: '20px 22px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: `linear-gradient(135deg, ${project.projectColor} 0%, ${project.projectColor}99 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 900,
                  fontSize: 14,
                  flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                }}
              >
                {project.companyName[0]}
              </div>
              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.8)',
                    fontWeight: 600,
                    letterSpacing: 0.5,
                    textTransform: 'uppercase',
                    fontFamily: 'monospace',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {project.companyName}
                </p>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: '#fff',
                    lineHeight: 1.2,
                    textShadow: '0 1px 4px rgba(0,0,0,0.4)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {project.projectName}
                </p>
              </div>
            </div>
            <span
              style={{
                background: 'rgba(255,255,255,0.92)',
                color: project.projectColor,
                fontSize: 11,
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 99,
                border: `1px solid ${project.projectColor}55`,
                flexShrink: 0,
                backdropFilter: 'blur(4px)',
              }}
            >
              {project.type}
            </span>
          </div>

          <div style={{ marginTop: 'auto' }}>
            <p style={{ fontSize: 13, color: '#fff', fontWeight: 600, marginBottom: 4, textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
              {project.title}
            </p>
            <p
              style={{
                fontSize: 12,
                color: 'rgba(255,255,255,0.8)',
                marginBottom: 14,
                fontStyle: 'italic',
                textShadow: '0 1px 3px rgba(0,0,0,0.5)',
              }}
            >
              {project.sector}
            </p>

            <button
              style={{
                width: '100%',
                padding: '9px 0',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.95)',
                color: project.projectColor,
                border: `1.5px solid rgba(255,255,255,0.6)`,
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
                transition: 'all 0.22s ease',
                backdropFilter: 'blur(4px)',
              }}
              onClick={e => {
                e.stopPropagation();
                openProjectDetails(project.id);
              }}
            >
              View Details →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
