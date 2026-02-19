import { FileText, Lightbulb } from 'lucide-react';

export const Icons = {
  logo: (props: React.ComponentProps<'svg'>) => (
    <svg {...props} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="20" fill="currentColor"/>
      <foreignObject x="20" y="20" width="60" height="60">
        <div className="flex items-center justify-center h-full">
            <Lightbulb className="w-12 h-12 text-background" strokeWidth={2}/>
        </div>
      </foreignObject>
    </svg>
  ),
};
