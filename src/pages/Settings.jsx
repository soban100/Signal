import { SettingsPanel } from '../components';

export default function Settings({ dark, onToggleDark }) {
  return <SettingsPanel dark={dark} onToggleDark={onToggleDark} />;
}