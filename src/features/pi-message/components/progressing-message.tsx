type Props = {
  variant?: "standard" | "search";
  dayMessage?: string | null;
};

export const Progress = ({ variant = "standard", dayMessage = null }: Props) => {
  return (
    <main
      className={
        "flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center text-4xl font-bold"
      }
    >
      <h3 className={variant === "search" ? "break-all motion-safe:animate-bounce" : "break-all motion-safe:animate-pulse"}>
        {"3.14159265358979323846264338327950288419716939937510..."}
      </h3>
      <h3>{variant === "search" ? "πの続きを探しています" : "割り切れないため処理に時間がかかっています"}</h3>
      {dayMessage && <p className="text-xl">{dayMessage}</p>}
    </main>
  );
};
