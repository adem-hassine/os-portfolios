import { useTheme } from '@/providers';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function ProjectMarkdown({ content }: { content: string }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const colors = isDark
    ? {
        heading: '#f8fafc',
        subheading: '#e2e8f0',
        body: '#cbd5e1',
        muted: '#94a3b8',
        strong: '#f8fafc',
        link: '#93c5fd',
        codeText: '#e2e8f0',
        codeBg: 'rgba(15, 23, 42, 0.92)',
        inlineCodeBg: 'rgba(148, 163, 184, 0.12)',
        inlineCodeBorder: 'rgba(148, 163, 184, 0.18)',
        quoteBorder: 'rgba(148, 163, 184, 0.22)',
      }
    : {
        heading: '#0f172a',
        subheading: '#1e293b',
        body: '#475569',
        muted: '#64748b',
        strong: '#1e293b',
        link: '#2563eb',
        codeText: '#0f172a',
        codeBg: '#f8fafc',
        inlineCodeBg: '#e2e8f0',
        inlineCodeBorder: '#cbd5e1',
        quoteBorder: '#cbd5e1',
      };

  const normalizedContent = content
    .split('\n')
    .map(line => line.replace(/^(?: {1,4}|\t)/, ''))
    .join('\n')
    .trim();

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '0.25rem',
              marginTop: '1rem',
              color: colors.heading,
            }}
          >
            {children}
          </h2>
        ),
        h2: ({ children }) => (
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '0.25rem',
              marginTop: '1rem',
              color: colors.heading,
            }}
          >
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3
            style={{
              fontWeight: 700,
              marginBottom: '0.5rem',
              marginTop: '1.25rem',
              color: colors.subheading,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: '0.8rem',
            }}
          >
            {children}
          </h3>
        ),
        h4: ({ children }) => (
          <h4
            style={{
              fontWeight: 700,
              marginBottom: '0.35rem',
              marginTop: '0.8rem',
              color: colors.subheading,
              fontSize: '0.9rem',
            }}
          >
            {children}
          </h4>
        ),
        p: ({ children }) => (
          <p
            style={{
              marginBottom: '0.5rem',
              color: colors.body,
              lineHeight: 1.7,
            }}
          >
            {children}
          </p>
        ),
        ul: ({ children }) => <ul style={{ marginBottom: '0.5rem', paddingLeft: '1.1rem', color: colors.body }}>{children}</ul>,
        li: ({ children }) => <li style={{ marginBottom: '0.3rem', color: colors.body }}>{children}</li>,
        strong: ({ children }) => <strong style={{ color: colors.strong }}>{children}</strong>,
        a: ({ children, href }) => (
          <a href={href} style={{ color: colors.link, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote
            style={{
              margin: '0.75rem 0',
              paddingLeft: '1rem',
              borderLeft: `3px solid ${colors.quoteBorder}`,
              color: colors.muted,
            }}
          >
            {children}
          </blockquote>
        ),
        code: ({ children, ...props }: any) =>
          props.inline ? (
            <code
              style={{
                color: colors.codeText,
                background: colors.inlineCodeBg,
                border: `1px solid ${colors.inlineCodeBorder}`,
                borderRadius: 6,
                padding: '0.12rem 0.35rem',
                fontSize: '0.9em',
              }}
            >
              {children}
            </code>
          ) : (
            <code
              style={{
                display: 'block',
                color: colors.codeText,
                background: colors.codeBg,
                border: `1px solid ${colors.inlineCodeBorder}`,
                borderRadius: 12,
                padding: '0.85rem 1rem',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {children}
            </code>
          ),
      }}
    >
      {normalizedContent}
    </ReactMarkdown>
  );
}
