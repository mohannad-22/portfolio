export type Product = {
    id: string;
    name: string;
    description: string;
    animationComponent: React.FC;
};

export type RobotState = 'idle' | 'guiding' | 'interacting';

export interface CTAButton {
    label: string;
    action: () => void;
}

export interface Review {
    id: string;
    rating: number;
    comment: string;
    reviewer: string;
}

export interface ClientCard {
    id: string;
    name: string;
    status: 'active' | 'inactive';
}

export interface AIChatbot {
    id: string;
    name: string;
    purpose: string;
}