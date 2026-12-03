import { useCallback, useEffect, useState } from 'react'

import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ProjectSpecModal } from '../components/ProjectSpecModal'
import { ResumeModal } from '../components/ResumeModal'

import { AboutPage } from './AboutPage'
import { ContactPage } from './ContactPage'
import { ExperiencePage } from './ExperiencePage'
import { OverviewPage } from './OverviewPage'
import { ProjectsPage } from './ProjectsPage'

import type {
    PageId,
    PortfolioProject,
    TransitionType,
} from '../types/portfolio'

import { useAppDispatch } from '../hooks/useAppDispatch'
import { fetchProfile } from '../store/slices/profileSlice'
import { useAppSelector } from '../hooks/useAppSelector'
import { fetchProjects } from '../store/slices/projectSlice'

const VALID_PAGES: PageId[] = [
    'overview',
    'projects',
    'experience',
    'about',
    'contact',
]

function getInitialPage(): PageId {
    const hash = window.location.hash.slice(1) as PageId

    return VALID_PAGES.includes(hash) ? hash : 'overview'
}

function getSavedTheme(): boolean {
    try {
        const saved = window.localStorage.getItem('portfolio_theme')
        return saved ? saved === 'dark' : true
    } catch {
        return true
    }
}

export default function Home() {
    const dispatch = useAppDispatch()

    const [activePage, setActivePage] = useState<PageId>(getInitialPage)
    const [transitionMode, setTransitionMode] =
        useState<TransitionType>('none')
    const [transitionKey, setTransitionKey] = useState(0)
    const [isDark, setIsDark] = useState<boolean>(getSavedTheme)
    const [selectedProject, setSelectedProject] =
        useState<PortfolioProject | null>(null)
    const [resumeModalOpen, setResumeModalOpen] = useState(false)

    // Fetch profile data through Redux.
    useEffect(() => {
        dispatch(fetchProfile())
        dispatch(fetchProjects())
    }, [dispatch])

    const {
        data: profile,
        loading: profileLoading,
        error: profileError,
    } = useAppSelector((state) => state.profile)
    const {
        data: projects,
        loading: projectsLoading,
        error: projectsError,
    } = useAppSelector((state) => state.projects)


    // Sync theme with the document and save the preference.
    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark)

        try {
            window.localStorage.setItem(
                'portfolio_theme',
                isDark ? 'dark' : 'light',
            )
        } catch {
            // Theme remains active for the current session.
        }
    }, [isDark])

    // Handle browser back and forward navigation.
    useEffect(() => {
        const onHashChange = () => {
            setActivePage(getInitialPage())
            setTransitionMode('none')
            window.scrollTo({ top: 0 })
        }

        window.addEventListener('hashchange', onHashChange)

        return () => {
            window.removeEventListener('hashchange', onHashChange)
        }
    }, [])

    const handleNavigate = useCallback(
        (page: PageId, transition: TransitionType = 'none') => {
            setTransitionMode(transition)

            if (transition === 'push') {
                setTransitionKey((key) => key + 1)
            }

            setActivePage(page)

            if (window.location.hash !== `#${page}`) {
                window.history.pushState(null, '', `#${page}`)
            }

            window.scrollTo({
                top: 0,
                behavior: transition === 'push' ? 'smooth' : 'auto',
            })
        },
        [],
    )

    return (
        <div className="min-h-screen bg-background text-on-surface flex flex-col">
            <Header
                activePage={activePage}
                onNavigate={handleNavigate}
                isDark={isDark}
                onToggleTheme={setIsDark}
            />

            <main className="w-full pt-16 bg-background min-h-screen flex-1">
                <div
                    key={
                        transitionMode === 'push'
                            ? `${activePage}-${transitionKey}`
                            : activePage
                    }
                    className={
                        transitionMode === 'push' ? 'animate-push-in' : undefined
                    }
                >
                    {activePage === 'overview' && (
                        <OverviewPage
                            profile={profile}
                            profileLoading={profileLoading}
                            profileError={profileError}
                            projects={projects}
                            projectsLoading={projectsLoading}
                            projectsError={projectsError}
                            onNavigate={handleNavigate}
                            onInspectProject={setSelectedProject}
                        />
                    )}

                    {activePage === 'projects' && (
                        <ProjectsPage
                            projects={projects}
                            loading={projectsLoading}
                            error={projectsError}
                            onInspectProject={setSelectedProject}
                        />
                    )}

                    {activePage === 'experience' && (
                        <ExperiencePage
                            onNavigate={handleNavigate}
                            onOpenResume={() => setResumeModalOpen(true)}
                        />
                    )}

                    {activePage === 'about' && (
                        <AboutPage onNavigate={handleNavigate} />
                    )}

                    {activePage === 'contact' && (
                        <ContactPage
                            onOpenResume={() => setResumeModalOpen(true)}
                        />
                    )}
                </div>
            </main>

            <Footer onNavigate={handleNavigate} />

            <ProjectSpecModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
                onDiscuss={() => handleNavigate('contact', 'push')}
            />

            <ResumeModal
                isOpen={resumeModalOpen}
                onClose={() => setResumeModalOpen(false)}
                onContact={() => handleNavigate('contact', 'push')}
            />
        </div>
    )
}