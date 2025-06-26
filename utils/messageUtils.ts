export const buttonClasses = (model: string, activeModel: string) =>
    `flex items-center gap-1 px-3 py-1 lg:!py-[0.31em] border border-n-4/50 rounded-full transition text-sm lg:text-[8px] leading-none ${
      activeModel === model
        ? "bg-black text-white dark:bg-white dark:text-black"
        : "bg-n-1 dark:bg-transparent dark:text-n-1 text-n-7 hover:bg-n-2/50 dark:hover:bg-n-2/25"
    }`;

export const MODEL_TYPES = {
    IMAGE: "create-image",
    CODER: "qwen-coder",
} as const;