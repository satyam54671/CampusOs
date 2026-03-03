'use client';

import { useEffect, useState } from 'react';
import { User, ShieldCheck } from 'lucide-react';

interface Mentor {
    id: number;
    name: string;
    subject: string;
    years_of_experience: number;
    specialization: string;
    profile_image?: string;
}

export default function MentorsList() {
    const [mentors, setMentors] = useState<Mentor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/api/mentors')
            .then((res) => res.json())
            .then((data) => {
                setMentors(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error fetching mentors:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="p-4 text-center">Loading mentors...</div>;
    }

    return (
        <div className="bg-white/50 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-indigo-600" />
                Available Mentors
            </h2>
            <div className="space-y-4">
                {mentors.map((mentor) => (
                    <div key={mentor.id} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-100 hover:border-indigo-200 transition-all hover:shadow-md cursor-pointer group">
                        {mentor.profile_image ? (
                            <img src={mentor.profile_image} alt={mentor.name} className="w-12 h-12 rounded-full border-2 border-slate-200 group-hover:border-indigo-400" />
                        ) : (
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border-2 border-slate-200">
                                <User className="text-slate-400" />
                            </div>
                        )}
                        <div>
                            <h3 className="font-semibold text-slate-800">{mentor.name}</h3>
                            <p className="text-sm text-slate-500">{mentor.specialization} • {mentor.years_of_experience} yrs</p>
                            <div className="mt-1 px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] inline-block rounded-full font-medium">
                                {mentor.subject}Expert
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
