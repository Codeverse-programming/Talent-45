
import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

const BackToTop = () => {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowButton(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);

        // Check the initial scroll position
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <>
            {showButton && (
                <button
                    onClick={scrollToTop}
                    aria-label="Back to top"
                    title="Back to top"
                    className="fixed bottom-6 right-6 z-50 flex items-center justify-center
                    w-16 h-16 rounded-full bg-[#feb908] text-[#020932]
                    shadow-lg hover:bg-[#fea008] hover:text-white
                    transition-all duration-300 animate-bounce cursor-pointer"
                >
                    <ChevronUp size={30} strokeWidth={3} />
                </button>
            )}
        </>
    );
};

export default BackToTop;
