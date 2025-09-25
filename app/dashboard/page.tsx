"use client"
import { formatDistanceToNow } from "date-fns";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, ChevronDown, Menu, Ellipsis } from "lucide-react";
import { div } from "motion/react-client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { GoogleGenAI } from "@google/genai";

interface Application {
        companyName: string;
        role: string;
        resumeLink: string;
        appliedAt: string;
}

const ai = new GoogleGenAI({ apiKey: 'AIzaSyBMtxZEatCMaIaFbjWQacgkqIp39X67M-E' })

const applications = [
        {
                companyName: "Google",
                role: "Software Engineer",
                resumeLink: "https://yourserver.com/resumes/resume_Google.pdf",
                appliedAt: "2025-04-24T10:30:00Z",
        },
        {
                companyName: "Microsoft",
                role: "Backend Developer",
                resumeLink: "https://yourserver.com/resumes/resume_Microsoft.pdf",
                appliedAt: "2025-04-25T14:45:00Z",
        },
        {
                companyName: "Amazon",
                role: "Cloud Engineer",
                resumeLink: "https://yourserver.com/resumes/resume_Amazon.pdf",
                appliedAt: "2025-04-23T09:00:00Z",
        },
        {
                companyName: "Meta",
                role: "Frontend Developer",
                resumeLink: "https://yourserver.com/resumes/resume_Meta.pdf",
                appliedAt: "2025-04-26T07:15:00Z",
        },
];

export function ApplicationTable() {
        const [companyNames, setCompanyNames] = useState<string[]>([]);
        const [applications, setApplications] = useState([]);
        const [apiData, setApiData] = useState([]);
        const [questions, setQuestions] = useState<{ [key: string]: any }[]>([]);

        useEffect(() => {
                const fetchData = async () => {
                        const response = await fetch("http://localhost:5000/api/logs");
                        const data = await response.json();
                        setApiData(data);

                        const companyNames = data.map((application: any) => application['company_name']);
                        setCompanyNames(companyNames);

                        const generatedApplications = companyNames.map((name: string) => ({
                                companyName: name,
                                role: "Software Engineer",
                                resumeLink: `https://example.com/resume/${Math.random().toString(36).substring(7)}`,
                                appliedAt: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)).toISOString(),
                        }));

                        // Enrich data with AI-generated questions and areas of interest
                        const enrichedData = await Promise.all(
                                data.map(async (application: any) => {
                                        const questionsPrompt = `Here are the details of the job application for ${application['company_name']}: ${application['job_description']}\n\nHere's the resume of the candidate: ${application['yaml_content']}\n\nGenerate a JSON object with two arrays:\n1. 'questions': 5 specific interview questions that relate to the job description and candidate's resume\n2. 'areasOfInterest': 6 key technical areas that the interview might focus on\n\nFormat: {"questions": [...], "areasOfInterest": [...]}`;

                                        const response = await ai.models.generateContent({
                                                model: 'gemini-2.0-flash',
                                                contents: questionsPrompt,
                                        });

                                        let parsedResponse;
                                        try {
                                                // Remove markdown code block formatting if present
                                                const cleanText = response.text
                                                        .replace(/```json\n/g, '')
                                                        .replace(/```/g, '')
                                                        .trim();

                                                parsedResponse = JSON.parse(cleanText);
                                        } catch (e) {
                                                parsedResponse = {
                                                        questions: ["Failed to generate questions"],
                                                        areasOfInterest: ["Failed to generate areas of interest"]
                                                };
                                        }

                                        return {
                                                ...application,
                                                questions: parsedResponse.questions,
                                                areasOfInterest: parsedResponse.areasOfInterest
                                        };
                                })
                        );

                        setApplications(generatedApplications);
                        setApiData(enrichedData);
                };

                fetchData();
        }, []);

        return (
                <div className="overflow-x-auto">
                        <Table>
                                <TableHeader>
                                        <TableRow>
                                                <TableHead>Company Name</TableHead>
                                                <TableHead>Role</TableHead>
                                                <TableHead>Posted</TableHead>
                                                <TableHead>Resume</TableHead>
                                                <TableHead>Options</TableHead>
                                        </TableRow>
                                </TableHeader>
                                <TableBody>
                                        {applications.map((application, index) => (
                                                <TableRow key={index}>
                                                        <TableCell>{application.companyName}</TableCell>
                                                        <TableCell>{application.role}</TableCell>
                                                        <TableCell>{formatDistanceToNow(new Date(application.appliedAt))} ago</TableCell>
                                                        <TableCell>
                                                                <Button asChild target="_blank" variant="link">
                                                                        <Link href={`https://bb37-2a09-bac5-3f16-11c3-00-1c5-49.ngrok-free.app/resumes/resume_${application.companyName}.pdf`}>
                                                                                Download Resume
                                                                        </Link>
                                                                </Button>
                                                        </TableCell>
                                                        <TableCell>
                                                                <Dialog>
                                                                        <DialogTrigger>
                                                                                <Button variant={"ghost"} size={"icon"}><Ellipsis /></Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                                <h3 className="font-bold text-lg">{apiData[index]["company_name"]}</h3>
                                                                                <div className="flex flex-col">
                                                                                        <Accordion type="single" collapsible className="w-full">
                                                                                                <AccordionItem value="item-1">
                                                                                                        <AccordionTrigger className="text-sm font-bold">Questions to prepare</AccordionTrigger>
                                                                                                        <AccordionContent className="text-sm">
                                                                                                                <div className="flex flex-col">
                                                                                                                        {apiData[index]?.questions?.map((question: string, qIndex: number) => (
                                                                                                                                <div key={qIndex}>
                                                                                                                                        {qIndex + 1}. {question}
                                                                                                                                </div>
                                                                                                                        ))}
                                                                                                                </div>
                                                                                                        </AccordionContent>
                                                                                                </AccordionItem>
                                                                                                <AccordionItem value="item-2">
                                                                                                        <AccordionTrigger className="text-sm font-bold">Potential Areas of Interest</AccordionTrigger>
                                                                                                        <AccordionContent className="text-sm">
                                                                                                                <div className="flex flex-col">
                                                                                                                        {apiData[index]?.areasOfInterest?.map((area: string, aIndex: number) => (
                                                                                                                                <div key={aIndex}>
                                                                                                                                        {aIndex + 1}. {area}
                                                                                                                                </div>
                                                                                                                        ))}
                                                                                                                </div>
                                                                                                        </AccordionContent>
                                                                                                </AccordionItem>
                                                                                        </Accordion>
                                                                                </div>
                                                                        </DialogContent>
                                                                </Dialog>
                                                        </TableCell>
                                                </TableRow>
                                        ))}
                                </TableBody>
                        </Table>
                </div>
        );
};

function Navbar() {
        const [isOpen, setIsOpen] = useState(false);

        return (
                <nav className="flex items-center justify-between px-6 md:px-[10%] h-32">
                        <h3 className="text-lg font-extrabold text-black dark:text-white">
                                MatchMy<span className="text-primary">Resume</span>
                        </h3>

                        {/* Desktop Nav Links */}
                        {/* // <ul className="hidden md:flex items-center space-x-8"> */}
                        {/* //         <li>Home</li> */}
                        {/* //         <li>Features</li> */}
                        {/* //         <li>Pricing</li> */}
                        {/* //         <li>Blog</li> */}
                        {/* //         <li>Contact</li> */}
                        {/* // </ul> */}

                        {/* CTA */}
                        <div className="hidden md:flex gap-3 items-center">
                                <DropdownMenu>
                                        <DropdownMenuTrigger>
                                                <Button variant={"outline"} className="font-semibold flex" asChild>
                                                        <div className="flex justify-between items-center">
                                                                Sanyam
                                                                <ChevronDown />

                                                        </div>
                                                </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                                <DropdownMenuItem>
                                                        My Profile
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="cursor-pointer text-red-500 font-semibold" asChild>
                                                        <Link href="/">
                                                                Log Out
                                                        </Link>
                                                </DropdownMenuItem>
                                        </DropdownMenuContent>

                                </DropdownMenu>
                        </div>

                        {/* Mobile Menu Button */}
                        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                                <Menu className="w-6 h-6" />
                        </button>

                        {/* Mobile Dropdown */}
                        {isOpen && (
                                <div className="absolute top-20 left-0 w-full bg-white shadow-md py-5 flex flex-col items-center space-y-4 md:hidden">
                                        <ul className="flex flex-col items-center space-y-4">
                                                <li>Home</li>
                                                <li>Features</li>
                                                <li>Pricing</li>
                                                <li>Blog</li>
                                                <li>Contact</li>
                                        </ul>
                                        <Button className="font-semibold border-2 bg-inherit" variant={"outline"}>
                                                Contact Sales
                                        </Button>
                                        <Button className="font-semibold">Sign Up</Button>
                                </div>
                        )}
                </nav>
        );
}

function AppliedJobs() {
        return (
                <div className="">
                        <h3 className="text-3xl font-extrabold text-black dark:text-white mb-8">
                                Resumes Generated
                        </h3>
                        <ApplicationTable />
                </div>
        )
}

export default function DashboardPage() {
        return (
                <>
                        <Navbar />
                        {/* Add tabs */}
                        <Tabs defaultValue="applied" className="mx-[10%]">
                                <TabsList className="justify-center">
                                        <TabsTrigger value="applied" className="">
                                                Generated Resumes
                                        </TabsTrigger>
                                        <TabsTrigger value="saved" className="">
                                                Job Listings
                                        </TabsTrigger>
                                </TabsList>
                                <TabsContent value="applied">
                                        <AppliedJobs />
                                </TabsContent>
                                <TabsContent value="saved">
                                        <JobListings />
                                </TabsContent>
                        </Tabs>
                </>
        )
}

function JobListings() {
        return (
                <div>
                        <div className="flex justify-between items-center">
                                <div className="mt-5">
                                        <h3 className="text-3xl font-extrabold text-black dark:text-white">
                                                Job Listings
                                        </h3>
                                        <p className="text-muted-foreground font-medium mt-1">
                                                We scrape Jobs from Naukri, Internshala & Remotive every 20 minutes.
                                        </p>
                                </div>


                                <TooltipProvider>
                                        <Tooltip>
                                                <Button className="font-bold"><Plus /> Scrape Jobs</Button>
                                                <TooltipContent>
                                                        Hello
                                                </TooltipContent>
                                        </Tooltip>
                                </TooltipProvider>
                        </div>

                        <div className="mt-5 border-1 border-t pb-12">
                                <Label className="mt-3">Scrape Results</Label>
                                <Textarea className="mt-2 bg-muted font-mono" placeholder="Scraped results will appear here" disabled rows={20} value={`

  /\\/\\   __ _| |_ ___| |__   /\\/\\  _   _ 
 /    \\ / _\` | __/ __| '_ \\ /    \\| | | |
/ /\\/\\ \\ (_| | || (__| | | / /\\/\\ \\ |_| |
\\/    \\/\\__,_|\\__\\___|_| |_\\/    \\/\\__, |
                                   |___/ 
   __                                    
  /__\\ ___  ___ _   _ _ __ ___   ___     
 / \\/// _ \\/ __| | | | '_ \` _ \\/ _ \\    
/ _  \\  __/\\__ \\ |_| | | | | | |  __/    
\\/ \\_/\\___||___/\\__,_|_| |_| |_|\___|

2025-04-27 04:32:52,298 - INFO - AFC is enabled with max remote calls: 10.
2025-04-27 04:32:59,511 - INFO - HTTP Request: POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent "HTTP/1.1 200 OK"
2025-04-27 04:32:59,513 - INFO - AFC remote call 1 is done.
Generated YAML content:
2025-04-27 04:33:00,366 - INFO - AFC is enabled with max remote calls: 10.
2025-04-27 04:33:06,976 - INFO - HTTP Request: POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent "HTTP/1.1 200 OK"
2025-04-27 04:33:06,980 - INFO - AFC remote call 1 is done.
Generated YAML content.
HTML resume generated as resume_generated_TeamLease Regtech.html.
PDF resume generated successfully as resume_TeamLease Regtech.pdf!
Resume generated for TeamLease Regtech successfully!
`} />
                        </div>
                </div>
        )
}
