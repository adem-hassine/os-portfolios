// Each thumbnail is a self-contained Finder-style card with the file name
// baked into the image, so the grid renders the image directly (no extra label).
const TRASH_ITEMS = [
    {
        name: "Newone.mov",
        thumb: "/shared/apps/trash/newone-mov.png"
    },
    {
        name: "Redesign concept",
        thumb: "/shared/apps/trash/redesign-concept.png"
    },
    {
        name: "Moodboard.pdf",
        thumb: "/shared/apps/trash/moodboard-pdf.png"
    },
    {
        name: "Concept v2",
        thumb: "/shared/apps/trash/concept-v2.png"
    },
    {
        name: "Concept v2",
        thumb: "/shared/apps/trash/concept-v2-search.png"
    },
    {
        name: "Boot tunes.wav",
        thumb: "/shared/apps/trash/boot-tunes-wav.png"
    },
    {
        name: "nautilus.flatpakref",
        thumb: "/shared/apps/trash/nautilus-flatpakref.png"
    },
];

export function Trash() {
    return (
        <div className="w-full h-full bg-[#ffffff] text-[#1f2937] select-none p-4 flex flex-wrap items-start content-start justify-start gap-x-6 gap-y-4 overflow-y-auto windowMainScreen">
            {
                TRASH_ITEMS.map((item, index) => (
                    <div
                        key={index}
                        tabIndex={0}
                        className="flex flex-col items-center outline-none w-28 rounded p-1 focus:bg-ub-orange focus:bg-opacity-30"
                    >
                        <img className="w-24" src={item.thumb} alt={item.name} />
                    </div>
                ))
            }
        </div>
    );
}

export default Trash;

export const displayTrash = () => {
    return <Trash />;
};
