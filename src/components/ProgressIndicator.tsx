import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  total: number;
  current: number;
}

export function ProgressIndicator({ total, current }: ProgressIndicatorProps) {
  return (
    <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-2">
      {[...Array(total)].map((_, i) => (
        <div key={i} className="flex flex-col items-center">
          <motion.div
            animate={{
              scale: current === i ? 1.5 : 1,
              backgroundColor: current === i ? '#EFA7C1' : 'rgba(207, 193, 208, 0.3)',
            }}
            transition={{ duration: 0.3 }}
            className="w-2 h-2 rounded-full"
          />
          {i < total - 1 && (
            <div className="w-[1px] h-4 bg-[#CFC1D0]/20 my-1" />
          )}
        </div>
      ))}
    </div>
  );
}
