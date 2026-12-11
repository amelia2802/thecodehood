import { Chip } from "@mui/material";

export default function FilterTooltip({
    options,
    selectedTech,
    setSelectedTech,
    globalFilter,
    setGlobalFilter
}) {

    const handleTechChange = (technology) => {
        setSelectedTech((prev) =>
            prev.includes(technology)
                ? prev.filter((item) => item !== technology)
                : [...prev, technology]
        );
    };

    const filterTypes = ["all", "global", "local"];

    return (
        <section className="flex flex-col gap-4">

            {/* Community Type */}
            <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-semibold">Community Type:</h4>

                {filterTypes.map((type) => (
                    <Chip
                        key={type}
                        label={type.charAt(0).toUpperCase() + type.slice(1)}
                        clickable
                        color={globalFilter === type ? "primary" : "default"}
                        variant={globalFilter === type ? "filled" : "outlined"}
                        onClick={() => setGlobalFilter(type)}
                    />
                ))}
            </div>

            {/* Technology Filter */}
            <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-semibold">Technologies:</h4>

                {options.length > 0 ? (
                    options.map((technology) => (
                        <Chip
                            key={technology}
                            label={technology}
                            clickable
                            color={selectedTech.includes(technology) ? "success" : "default"}
                            variant={selectedTech.includes(technology) ? "filled" : "outlined"}
                            onClick={() => handleTechChange(technology)}
                        />
                    ))
                ) : (
                    <p>No technologies available yet.</p>
                )}
            </div>

        </section>
    );
}