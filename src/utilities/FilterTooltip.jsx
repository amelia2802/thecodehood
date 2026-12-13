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

            <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-semibold">Community Type:</h4>

                {filterTypes.map((type) => (
                    <Chip
                        key={type}
                        label={type.charAt(0).toUpperCase() + type.slice(1)}
                        clickable
                        sx={{
                            backgroundColor: globalFilter === type ? "#5A321A" : "#e3ddd7",
                            color: globalFilter === type ? "#ffffff" : "#5A321A",
                            border: "1px solid #5A321A",
                            "&:hover": {
                                backgroundColor: globalFilter === type ? "#8b5b30" : "#d5c9bd"
                            }
                        }}
                        onClick={() => setGlobalFilter(type)}
                    />
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-semibold">Technologies:</h4>

                {options.length > 0 ? (
                    options.map((technology) => (
                        <Chip
                            key={technology}
                            label={technology}
                            clickable
                            sx={{
                                backgroundColor: selectedTech.includes(technology) ? "#8b5b30" : "#e3ddd7",
                                color: selectedTech.includes(technology) ? "#ffffff" : "#5A321A",
                                border: "1px solid #8b5b30",
                                "&:hover": {
                                    backgroundColor: selectedTech.includes(technology) ? "#5A321A" : "#d5c9bd"
                                }
                            }}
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