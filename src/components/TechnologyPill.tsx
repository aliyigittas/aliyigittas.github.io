function TechnologyPill({ name, icon }: { name: string, icon: string }) {
    return (
        <span
            className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded-xs flex flex-row gap-2 items-center hover:bg-gray-300 dark:hover:bg-gray-800 transition-all duration-300 w-fit h-8"
        >
            <img src={icon} alt={""} className="w-fit h-4" />
            {name}
        </span>
    );
}

export default TechnologyPill;