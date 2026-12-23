import { socialLinks } from '@/shared/apps/config/social-links'
import profile from '@/shared/apps/config/profile'
import { t } from '@/shared/apps/config/i18n'

interface DefaultMenuProps {
    active: boolean;
}

function DefaultMenu({ active }: DefaultMenuProps) {
    return (
        <div id="default-menu" className={(active ? " block " : " hidden ") + " cursor-default w-52 context-menu-bg border text-left border-gray-900 rounded text-white py-4 absolute z-50 text-sm"}>
            {socialLinks.github && (
                <a rel="noreferrer noopener" href={socialLinks.github} target="_blank" className="w-full block cursor-default py-0.5 hover:bg-ub-warm-grey hover:bg-opacity-20 mb-1.5">
                    <span className="ml-5">🌟</span> <span className="ml-2">{t('menu.github')}</span>
                </a>
            )}
            {socialLinks.github && <Devider />}
            {socialLinks.linkedin && (
                <a rel="noreferrer noopener" href={socialLinks.linkedin} target="_blank" className="w-full block cursor-default py-0.5 hover:bg-ub-warm-grey hover:bg-opacity-20 mb-1.5">
                    <span className="ml-5">🙋‍♂️</span> <span className="ml-2">{t('menu.follow')} <strong>Linkedin</strong></span>
                </a>
            )}
            {socialLinks.github && (
                <a rel="noreferrer noopener" href={socialLinks.github} target="_blank" className="w-full block cursor-default py-0.5 hover:bg-ub-warm-grey hover:bg-opacity-20 mb-1.5">
                    <span className="ml-5">🤝</span> <span className="ml-2">{t('menu.follow')} <strong>Github</strong></span>
                </a>
            )}
            <a rel="noreferrer noopener" href={`mailto:${profile.email}`} target="_blank" className="w-full block cursor-default py-0.5 hover:bg-ub-warm-grey hover:bg-opacity-20 mb-1.5">
                <span className="ml-5">📥</span> <span className="ml-2">{t('menu.contact')}</span>
            </a>
            <Devider />
            <div onClick={() => { localStorage.clear(); window.location.reload() }} className="w-full block cursor-default py-0.5 hover:bg-ub-warm-grey hover:bg-opacity-20 mb-1.5">
                <span className="ml-5">🧹</span> <span className="ml-2">{t('menu.reset')}</span>
            </div>
        </div>
    )
}

function Devider() {
    return (
        <div className="flex justify-center w-full">
            <div className=" border-t border-gray-900 py-1 w-2/5"></div>
        </div>
    );
}

export default DefaultMenu
