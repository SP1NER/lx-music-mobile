import { memo } from 'react'
import { View, TouchableOpacity } from 'react-native'

import Section from '../components/Section'

import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import Text from '@/components/common/Text'
import { showPactModal } from '@/core/common'

const QUOTES: string[] = [
  '「我讨厌温柔的人。因为对所有人都温柔的人，也会对你温柔。」',
  '「真正的孤独，是不需要任何人理解的。」',
  '「青春，就是一场充满了虚伪、背叛与欺瞒的罪恶。」',
  '「不期待，就不会失望。」',
  '「我要的，不是友情，也不是爱情，只是那份淡淡的、不会伤害任何人的独处。」',
  '「孤高，即是王道。」',
]

export default memo(() => {
  const theme = useTheme()

  const quoteStyle = {
    ...styles.quote,
    color: theme['c-primary-font'],
  } as const

  return (
    <Section title="关于比企古音乐">
      <View style={styles.part}>
        <Text style={styles.text}><Text style={styles.boldText}>比企古音乐</Text> 是一款免费开源的音乐播放软件，软件作者 <Text style={styles.boldText}>比企古西</Text>。</Text>
      </View>
      <View style={styles.part}>
        <Text style={styles.text}>本软件完全免费，不提供任何商业服务，也不设所谓「官方客服」。</Text>
      </View>
      <View style={styles.part}>
        <Text style={styles.text}>你已签署本软件的</Text>
        <TouchableOpacity onPress={() => { showPactModal() }}><Text style={styles.text} color={theme['c-primary-font']}>许可协议</Text></TouchableOpacity>
        <Text style={styles.text}>。</Text>
      </View>
      <View style={styles.part}>
        <Text style={styles.text}>本软件仅用于对新技术的学习与研究，直至停止维护都将会一直保持纯净。</Text>
      </View>
      <View style={styles.quoteBox}>
        <Text style={styles.quoteTitle}>大老师语录</Text>
        {
          QUOTES.map((q, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <Text key={i} style={quoteStyle}>{q}</Text>
          ))
        }
      </View>
    </Section>
  )
})

const styles = createStyle({
  part: {
    marginLeft: 15,
    marginRight: 15,
    marginBottom: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  text: {
    fontSize: 14,
    textAlignVertical: 'bottom',
  },
  boldText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlignVertical: 'bottom',
  },
  quoteBox: {
    marginLeft: 15,
    marginRight: 15,
    marginBottom: 14,
    paddingTop: 10,
    paddingBottom: 4,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#6880a4',
  },
  quoteTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  quote: {
    fontSize: 13,
    lineHeight: 22,
    marginBottom: 6,
  },
})
