export default function Card({ children, className = '' }) {
    return (
        <div className={`glass-panel p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${className}`}>
            {children}
        </div>
    );
}
