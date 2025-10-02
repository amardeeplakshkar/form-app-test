import { FieldType } from '@/types'

import { 
  FiCheckSquare, FiCalendar, FiClock, FiUpload, FiEdit3, FiKey, FiPhone, FiList, 
  FiToggleLeft, FiTag, FiStar, FiCreditCard, FiMapPin
} from "react-icons/fi";
import { FaRegListAlt, FaSignature, FaSlidersH } from "react-icons/fa";
import { MdOutlineRateReview, MdOutlineRadioButtonChecked } from "react-icons/md";

export const fieldTypes : FieldType[] = [
  { name: 'Checkbox', isNew: false, icon: FiCheckSquare },
  { name: 'Combobox', isNew: false, icon: FaRegListAlt },
  { name: 'Date Picker', isNew: false, icon: FiCalendar },
  { name: 'Datetime Picker', isNew: true, icon: FiClock },
  { name: 'File Input', isNew: false, icon: FiUpload },
  { name: 'Input', isNew: false, icon: FiEdit3 },
  { name: 'Input OTP', isNew: false, icon: FiKey },
  { name: 'Location Input', isNew: true, icon: FiMapPin },
  { name: 'Multi Select', isNew: false, icon: FaRegListAlt },
  { name: 'Password', isNew: false, icon: FiKey },
  { name: 'Phone', isNew: false, icon: FiPhone },
  { name: 'Select', isNew: false, icon: FiList },
  { name: 'Signature Input', isNew: true, icon: FaSignature },
  { name: 'Slider', isNew: false, icon: FaSlidersH },
  { name: 'Smart Datetime Input', isNew: true, icon: FiClock },
  { name: 'Switch', isNew: false, icon: FiToggleLeft },
  { name: 'Tags Input', isNew: false, icon: FiTag },
  { name: 'Textarea', isNew: false, icon: MdOutlineRateReview },
  { name: 'Rating', isNew: true, icon: FiStar },
  { name: 'RadioGroup', isNew: true, icon: MdOutlineRadioButtonChecked },
  { name: 'Credit Card', isNew: true, icon: FiCreditCard },
];


export const defaultFieldConfig: Record<
  string,
  { label: string; description: string; placeholder?: any }
> = {
  Checkbox: {
    label: 'Use different settings for my mobile devices',
    description:
      'You can manage your mobile notifications in the mobile settings page.',
  },
  Combobox: {
    label: 'Language',
    description: 'This is the language that will be used in the dashboard.',
  },
  'Date Picker': {
    label: 'Date of birth',
    description: 'Your date of birth is used to calculate your age.',
  },
  'Datetime Picker': {
    label: 'Submission Date',
    description: 'Add the date of submission with detailly.',
  },
  'File Input': {
    label: 'Select File',
    description: 'Select a file to upload.',
  },
  Input: {
    label: 'Username',
    description: 'This is your public display name.',
    placeholder: 'shadcn',
  },
  'Input OTP': {
    label: 'One-Time Password',
    description: 'Please enter the one-time password sent to your phone.',
  },
  'Location Input': {
    label: 'Select Country',
    description:
      'If your country has states, it will be appear after selecting country',
  },
  'Multi Select': {
    label: 'Select your framework',
    description: 'Select multiple options.',
  },
  Select: {
    label: 'Email',
    description: 'You can manage email addresses in your email settings.',
    placeholder: 'Select a verified email to display',
  },
  Slider: {
    label: 'Set Price Range',
    description: 'Adjust the price by sliding.',
  },
  'Signature Input': {
    label: 'Sign here',
    description: 'Please provide your signature above',
  },
  'Smart Datetime Input': {
    label: "What's the best time for you?",
    description: 'Please select the full time',
  },
  Switch: {
    label: 'Marketing emails',
    description: 'Receive emails about new products, features, and more.',
  },
  'Tags Input': { label: 'Enter your tech stack.', description: 'Add tags.' },
  Textarea: {
    label: 'Bio',
    description: 'You can @mention other users and organizations.',
  },
  Password: {
    label: 'Password',
    description: 'Enter your password.',
  },
  Phone: {
    label: 'Phone number',
    description: 'Enter your phone number.',
  },
  Rating: {
    label: 'Rating',
    description: 'Please provide your rating.',
  },
  RadioGroup: {
    label: 'Gender',
    description: 'Select your gender',
  },
  'Credit Card': {
    label: 'Credit Card Information',
    description: 'Enter your credit card details for payment.',
  },
}
