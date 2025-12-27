import React from 'react';
import { Award, BookOpen, Users } from 'lucide-react';

export interface Lecture {
  id: string;
  title: string;
  duration: string;
  videoUrl: string; // Embed URL or path
  isLocked: boolean;
}

export interface Note {
  id: string;
  title: string;
  pdfUrl: string;
}

export interface Course {
  id: number;
  title: string;
  bengali: string;
  image: string;
  iconName: 'Award' | 'BookOpen' | 'Users';
  desc: string;
  price: string;
  priceNum: number;
  duration: string;
  features: string[];
  lectures: Lecture[];
  notes: Note[];
}

export const COURSES_DATA: Course[] = [
  {
    id: 1,
    title: "WBP Exam Mastery",
    bengali: "পশ্চিমবঙ্গ পুলিশ প্রস্তুতি",
    image: "https://images.pexels.com/photos/14260022/pexels-photo-14260022.jpeg?auto=compress&cs=tinysrgb&w=800",
    iconName: 'Award',
    desc: "Comprehensive coaching for Constable & SI. Includes Prelims & Mains modules with OMR practice sets.",
    price: "4,999",
    priceNum: 4999,
    duration: "6 Months Intensive",
    features: [
      "Daily Live & Recorded Classes",
      "Subject-wise Special PDF Notes",
      "Weekly 100-mark OMR Mock Tests",
      "Physical Measurement & Efficiency Guidance",
      "Previous 10 Year Question Analysis"
    ],
    lectures: [
      { id: 'l1', title: 'Introduction to WBP Syllabus', duration: '15:20', videoUrl: 'https://www.youtube.com/embed/SzwlIbI8GI0', isLocked: false },
      { id: 'l2', title: 'General Awareness: History of Bengal', duration: '45:10', videoUrl: 'https://www.youtube.com/embed/SzwlIbI8GI0', isLocked: true },
      { id: 'l3', title: 'Mathematics: Ratio & Proportion', duration: '38:00', videoUrl: 'https://www.youtube.com/embed/SzwlIbI8GI0', isLocked: true },
    ],
    notes: [
      { id: 'n1', title: 'WBP Syllabus PDF', pdfUrl: '#' },
      { id: 'n2', title: 'History Notes (Ancient)', pdfUrl: '#' },
    ]
  },
  {
    id: 2,
    title: "TET Achievement",
    bengali: "টেট প্রস্তুতি",
    image: "https://images.pexels.com/photos/6936017/pexels-photo-6936017.jpeg?auto=compress&cs=tinysrgb&w=800",
    iconName: 'BookOpen',
    desc: "Expert pedagogy sessions for Primary & Upper Primary TET aspirants with subject specialists.",
    price: "3,499",
    priceNum: 3499,
    duration: "5 Months Course",
    features: [
      "Child Development & Pedagogy Specialist",
      "Language & Subject Specific Pedagogy",
      "Chapter-wise MCQ Practice Sets",
      "Special Mock Test Series (Latest Pattern)",
      "24/7 Doubt Clearing Support"
    ],
    lectures: [
      { id: 'l1', title: 'Child Psychology Basics', duration: '20:00', videoUrl: 'https://www.youtube.com/embed/SzwlIbI8GI0', isLocked: false },
      { id: 'l2', title: 'Pedagogy of Mathematics', duration: '55:00', videoUrl: 'https://www.youtube.com/embed/SzwlIbI8GI0', isLocked: true },
    ],
    notes: [
      { id: 'n1', title: 'CDP Chapter 1 Notes', pdfUrl: '#' }
    ]
  },
  {
    id: 3,
    title: "School Excellence",
    bengali: "৫ম - ১২শ টিউশন",
    image: "https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=800",
    iconName: 'Users',
    desc: "Board-focused guidance for Science and Arts streams from Class 5 to 12. Personalized attention.",
    price: "500 - 1,200",
    priceNum: 1200,
    duration: "Academic Year",
    features: [
      "Small Batch Size for Personal Attention",
      "Strict Board Syllabus Coverage",
      "Monthly Progress Report for Parents",
      "Special Classes for Weak Subjects",
      "Competitive Foundation for Junior Classes"
    ],
    lectures: [
      { id: 'l1', title: 'Class 10: Algebra Basics', duration: '30:00', videoUrl: 'https://www.youtube.com/embed/SzwlIbI8GI0', isLocked: false },
    ],
    notes: [
      { id: 'n1', title: 'Formula Sheet', pdfUrl: '#' }
    ]
  }
];