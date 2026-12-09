import Hero from '@/components/Hero'
import ExpandableExperimentSection from '@/components/experiments/ExpandableExperimentSection'
import HomepageLogicGateSimulator from '@/components/experiments/electronics/HomepageLogicGateSimulator'
import { laboratories } from '@/lib/laboratories'

const { icon: ElectronicsIcon, href: electronicsHref } = laboratories.electronics

const page = () => {
  return (
    <div>
      <Hero/>
      <ExpandableExperimentSection
        icon={<ElectronicsIcon size={23} />}
        title="Interactive Electronics"
        description="Explore digital logic through hands-on experimentation."
      >
        <HomepageLogicGateSimulator laboratoryHref={electronicsHref} />
      </ExpandableExperimentSection>
    </div>
  )
}

export default page
