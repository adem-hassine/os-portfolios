import profile from './config/profile'
import { socialLinks } from './config/social-links'

// Prefer an explicit code repo; otherwise open the user's GitHub in the
// github1s web editor (https://github.com/conwnet/github1s — not my work, but amazing!)
function resolveCodeUrl() {
    if (profile.codeRepoUrl) return profile.codeRepoUrl;
    if (socialLinks.github) return socialLinks.github.replace('github.com', 'github1s.com');
    return '';
}

export default function VsCode() {
    const url = resolveCodeUrl();
    if (!url) {
        return (
            <div className="h-full w-full flex flex-col items-center justify-center text-center px-6 text-gray-300 bg-ub-cool-grey">
                <div className="text-lg font-medium text-white">No code repository configured</div>
                <p className="mt-2 text-sm max-w-md">
                    Set <span className="text-ubt-gedit-orange">codeRepoUrl</span> in
                    <span className="text-ubt-gedit-orange"> shared-config/profile.json</span> to browse your code here.
                </p>
            </div>
        );
    }
    return (
        <iframe src={url} frameBorder="0" title="VsCode" className="h-full w-full bg-ub-cool-grey"></iframe>
    )
}

export const displayVsCode = () => {
    return <VsCode />;
}
